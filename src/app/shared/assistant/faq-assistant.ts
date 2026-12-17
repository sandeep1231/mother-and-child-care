import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactLinksService } from '../../core/contact/contact-links.service';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TranslationKey } from '../../core/i18n/translations.en';
import { Faq, FaqTopic, LocalizedText } from '../../core/models/content.models';
import { ContentRepository } from '../../data/content.repository';
import { Icon } from '../ui/icon';
import { AssistantLink, TOPIC_INTRO, WELCOME, relatedTo, reply } from './assistant-engine';

const TOPIC_ORDER: { topic: FaqTopic; icon: string }[] = [
  { topic: 'clinic', icon: 'geo-alt' },
  { topic: 'doctors', icon: 'people' },
  { topic: 'visit', icon: 'clipboard2-pulse' },
  { topic: 'womens-health', icon: 'flower1' },
  { topic: 'child-health', icon: 'balloon-heart' },
  { topic: 'emergency', icon: 'exclamation-triangle' },
];

type Chip =
  | { kind: 'faq'; faq: Faq }
  | { kind: 'topic'; topic: FaqTopic; icon: string; label: TranslationKey }
  | { kind: 'topics' };

/** Exactly one of text / loc / key is set. Chip choices keep their localized form so they follow a language switch. */
interface UserMessage {
  id: number;
  from: 'user';
  text?: string;
  loc?: LocalizedText;
  key?: TranslationKey;
}

interface BotMessage {
  id: number;
  from: 'bot';
  text: LocalizedText;
  link?: AssistantLink;
  urgent?: boolean;
  chips: Chip[];
}

type Message = UserMessage | BotMessage;

const TOPIC_INTRO_TOPICS: LocalizedText = {
  en: 'Sure — what would you like to know about?',
  or: 'ନିଶ୍ଚୟ — ଆପଣ କେଉଁ ବିଷୟରେ ଜାଣିବାକୁ ଚାହାଁନ୍ତି?',
};

/** Short pause so replies read like a conversation rather than an instant swap. */
const REPLY_DELAY_MS = 450;

/**
 * Clinic chat assistant. Answers typed questions and topic choices from prepared, approved
 * answers using a local rule-based engine. No network calls, no AI, nothing stored —
 * the conversation lives in memory and is gone when the page closes.
 */
@Component({
  selector: 'app-faq-assistant',
  imports: [RouterLink, TranslatePipe, LocalizePipe, Icon],
  templateUrl: './faq-assistant.html',
  styleUrl: './faq-assistant.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
    '[class.has-contact-bar]': 'contact.hasActions()',
  },
})
export class FaqAssistant {
  private readonly repo = inject(ContentRepository);
  private readonly injector = inject(Injector);
  protected readonly contact = inject(ContactLinksService);

  protected readonly open = signal(false);
  protected readonly typing = signal(false);
  protected readonly draft = signal('');
  protected readonly messages = signal<Message[]>([]);
  protected readonly lastBotId = computed(() => {
    const list = this.messages();
    for (let i = list.length - 1; i >= 0; i--) if (list[i].from === 'bot') return list[i].id;
    return -1;
  });

  private nextId = 0;
  private pending?: ReturnType<typeof setTimeout>;

  private readonly launcher = viewChild<ElementRef<HTMLButtonElement>>('launcher');
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');
  private readonly log = viewChild<ElementRef<HTMLElement>>('log');

  private faqs(): Faq[] {
    return this.repo.faqs();
  }

  private topicChips(): Chip[] {
    return TOPIC_ORDER.filter((t) => this.repo.faqs(t.topic).length > 0).map((t) => ({
      kind: 'topic' as const,
      topic: t.topic,
      icon: t.icon,
      label: `faqTopic.${t.topic}` as TranslationKey,
    }));
  }

  protected toggle(): void {
    if (this.open()) {
      this.close();
      return;
    }
    if (!this.messages().length) this.restart();
    this.open.set(true);
    this.afterRender(() => {
      this.scrollToEnd();
      this.input()?.nativeElement.focus();
    });
  }

  protected close(returnFocus = true): void {
    this.open.set(false);
    if (returnFocus) queueMicrotask(() => this.launcher()?.nativeElement.focus());
  }

  protected onEscape(): void {
    if (this.open()) this.close();
  }

  protected restart(): void {
    clearTimeout(this.pending);
    this.typing.set(false);
    this.messages.set([]);
    this.pushBot({ text: WELCOME, chips: this.topicChips() });
    this.afterRender(() => this.input()?.nativeElement.focus());
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const text = this.draft().trim();
    if (!text || this.typing()) return;
    this.draft.set('');
    // clear the field directly too: if no render ran since the last keystroke, the
    // [value] binding would not notice the change back to ''
    const field = this.input()?.nativeElement;
    if (field) field.value = '';
    this.pushUser({ text });
    this.respond(() => {
      const r = reply(text, this.faqs());
      return {
        text: r.faq ? r.faq.answer : r.text!,
        link: r.faq ? r.faq.link : r.link,
        urgent: r.urgent,
        chips: this.withTopics(r.suggestions.map((faq) => ({ kind: 'faq' as const, faq }))),
      };
    });
  }

  protected choose(chip: Chip): void {
    if (this.typing()) return;
    switch (chip.kind) {
      case 'faq':
        this.pushUser({ loc: chip.faq.question });
        this.respond(() => ({
          text: chip.faq.answer,
          link: chip.faq.link,
          urgent: chip.faq.topic === 'emergency',
          chips: this.withTopics(relatedTo(chip.faq, this.faqs()).map((faq) => ({ kind: 'faq' as const, faq }))),
        }));
        break;
      case 'topic': {
        this.pushUser({ key: chip.label });
        this.respond(() => ({
          text: TOPIC_INTRO,
          urgent: chip.topic === 'emergency',
          chips: this.withTopics(this.repo.faqs(chip.topic).map((faq) => ({ kind: 'faq' as const, faq }))),
        }));
        break;
      }
      case 'topics':
        this.pushUser({ key: 'assistant.browseTopics' });
        this.respond(() => ({ text: TOPIC_INTRO_TOPICS, chips: this.topicChips() }));
        break;
    }
  }

  /** Following an in-site link closes the panel; focus moves with the navigation. */
  protected onLinkFollowed(): void {
    this.close(false);
  }


  protected trackChip(chip: Chip): string {
    return chip.kind === 'faq' ? chip.faq.id : chip.kind === 'topic' ? chip.topic : 'topics';
  }

  // -------------------------------------------------------------------------

  private withTopics(chips: Chip[]): Chip[] {
    return [...chips, { kind: 'topics' }];
  }

  private pushUser(content: Omit<UserMessage, 'id' | 'from'>): void {
    this.messages.update((list) => [...list, { ...content, id: this.nextId++, from: 'user' }]);
    this.afterRender(() => this.scrollToEnd());
  }

  private pushBot(message: Omit<BotMessage, 'id' | 'from'>): void {
    this.messages.update((list) => [...list, { ...message, id: this.nextId++, from: 'bot' }]);
    this.afterRender(() => this.scrollToEnd());
  }

  private respond(build: () => Omit<BotMessage, 'id' | 'from'>): void {
    this.typing.set(true);
    this.afterRender(() => this.scrollToEnd());
    this.pending = setTimeout(() => {
      this.typing.set(false);
      this.pushBot(build());
    }, REPLY_DELAY_MS);
  }

  private scrollToEnd(): void {
    const el = this.log()?.nativeElement;
    if (el) el.scrollTop = el.scrollHeight;
  }

  private afterRender(fn: () => void): void {
    afterNextRender(fn, { injector: this.injector });
  }
}
