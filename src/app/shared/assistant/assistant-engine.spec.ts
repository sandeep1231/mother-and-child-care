import { isVisible } from '../../core/content/content-visibility';
import { FAQS } from '../../data/faqs.data';
import { normalize, reply } from './assistant-engine';

const approved = FAQS.filter((f) => isVisible(f.approval));
const ask = (q: string) => reply(q, approved);

describe('assistant engine', () => {
  it('normalizes punctuation and case but keeps Odia text', () => {
    expect(normalize('  Where IS the clinic?! ')).toBe('where is the clinic');
    expect(normalize('କ୍ଲିନିକ୍ କେଉଁଠି?')).toBe('କ୍ଲିନିକ୍ କେଉଁଠି');
  });

  it.each([
    ['Where is the clinic?', 'where'],
    ['what is your address', 'where'],
    ['How can I contact you', 'contact'],
    ['what is the phone number', 'contact'],
    ['what are your timings', 'hours'],
    ['is the clinic open on sunday', 'hours'],
    ['କ୍ଲିନିକ୍ ସମୟ', 'hours'],
    ['can i book an appointment online', 'booking'],
    ['Which doctor should I see?', 'which-doctor'],
    ['what should I bring for my first visit', 'bring'],
    ['vaccination schedule', 'vaccine-schedule'],
    ['are you a bot?', 'is-chat'],
    ['କ୍ଲିନିକ୍ କେଉଁଠି ଅଛି?', 'where'],
    ['ଟୀକାକରଣ ସୂଚୀ', 'vaccine-schedule'],
  ])('answers "%s" with the %s FAQ', (question, id) => {
    const r = ask(question);
    expect(r.kind).toBe('faq');
    expect(r.faq?.id).toBe(id);
  });

  it('puts emergencies first', () => {
    for (const q of ['heavy bleeding after delivery', 'my baby is not breathing', 'ଜରୁରୀ ସାହାଯ୍ୟ']) {
      const r = ask(q);
      expect(r.kind).toBe('emergency');
      expect(r.urgent).toBe(true);
    }
  });

  it('never gives medical advice for symptoms or medicines', () => {
    for (const q of ['my child has fever', 'what medicine for cough', 'ପିଲାର ଜ୍ୱର ହେଉଛି']) {
      const r = ask(q);
      expect(r.kind).toBe('medical');
      expect(r.link?.route).toBe('/contact');
    }
  });

  it('still routes "which doctor" questions that mention a symptom', () => {
    expect(ask('which doctor should I see for fever').faq?.id).toBe('which-doctor');
  });

  it('warns instead of accepting phone numbers or email addresses', () => {
    expect(ask('call me on 98765 43210').kind).toBe('privacy');
    expect(ask('my email is someone@example.com').kind).toBe('privacy');
  });

  it('signposts site pages for topics', () => {
    expect(ask('pregnancy').link?.route).toBe('/pregnancy-journey');
    expect(ask('tell me about Dr Mishra').link?.route).toBe('/doctors/biswajit-mishra');
    expect(ask('newborn jaundice').link?.route).toBe('/newborn-care');
  });

  it('handles greetings, thanks and unknown questions', () => {
    expect(ask('hello').kind).toBe('greeting');
    expect(ask('thank you').kind).toBe('thanks');
    const r = ask('do you sell bicycles');
    expect(r.kind).toBe('fallback');
    expect(r.suggestions.length).toBeGreaterThan(0);
  });

  it('only ever answers with approved FAQs', () => {
    const hidden = FAQS.filter((f) => !isVisible(f.approval));
    for (const f of hidden) {
      const r = ask(f.question.en);
      expect(r.faq?.id).not.toBe(f.id);
      expect(r.suggestions.map((s) => s.id)).not.toContain(f.id);
    }
  });
});
