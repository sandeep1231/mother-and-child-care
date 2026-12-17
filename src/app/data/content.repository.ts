import { Injectable } from '@angular/core';
import { isVisible } from '../core/content/content-visibility';
import {
  Article,
  DoctorProfile,
  Faq,
  FaqTopic,
  GalleryImage,
  Milestone,
  ServiceCategory,
  TopicPage,
  Trimester,
  VaccinationStage,
} from '../core/models/content.models';
import { ARTICLES } from './articles.data';
import { DOCTORS } from './doctors.data';
import { EDUCATION_APPROVAL, MILESTONES, TRIMESTERS, VACCINATION_STAGES } from './education.data';
import { FAQS } from './faqs.data';
import { GALLERY } from './gallery.data';
import { SERVICES } from './services.data';
import { TOPICS } from './topics.data';

/**
 * Content access for the whole site. Pages depend on this abstraction only, so
 * Phase 2 can provide an API-backed implementation without changing components.
 * Every method returns only content that may be shown in the current build.
 */
export abstract class ContentRepository {
  abstract doctors(): DoctorProfile[];
  abstract doctor(slug: string): DoctorProfile | undefined;
  abstract services(): ServiceCategory[];
  /** Topic page shell (always available) — check `topicSectionsVisible` before showing sections. */
  abstract topic(id: string): TopicPage | undefined;
  abstract topicSectionsVisible(topic: TopicPage): boolean;
  /** Care page shells (title, intro, icon), optionally only those led by one doctor. */
  abstract topics(doctorSlug?: string): TopicPage[];
  abstract articles(): Article[];
  abstract article(slug: string): Article | undefined;
  abstract faqs(topic?: FaqTopic): Faq[];
  abstract gallery(): GalleryImage[];
  abstract vaccinationStages(): VaccinationStage[];
  abstract trimesters(): Trimester[];
  abstract milestones(): Milestone[];
}

/** Phase 1 implementation backed by typed local data — no HTTP calls. */
@Injectable()
export class StaticContentRepository extends ContentRepository {
  doctors(): DoctorProfile[] {
    return DOCTORS;
  }

  doctor(slug: string): DoctorProfile | undefined {
    return DOCTORS.find((d) => d.slug === slug);
  }

  services(): ServiceCategory[] {
    return SERVICES.filter((s) => isVisible(s.approval));
  }

  topic(id: string): TopicPage | undefined {
    return TOPICS[id];
  }

  topicSectionsVisible(topic: TopicPage): boolean {
    return isVisible(topic.approval);
  }

  topics(doctorSlug?: string): TopicPage[] {
    const all = Object.values(TOPICS);
    return doctorSlug ? all.filter((t) => t.doctorSlug === doctorSlug) : all;
  }

  articles(): Article[] {
    return ARTICLES.filter((a) => isVisible({ status: a.review.status, source: a.review.source }));
  }

  article(slug: string): Article | undefined {
    return this.articles().find((a) => a.slug === slug);
  }

  faqs(topic?: FaqTopic): Faq[] {
    return FAQS.filter((f) => isVisible(f.approval) && (!topic || f.topic === topic));
  }

  gallery(): GalleryImage[] {
    return GALLERY.filter((g) => isVisible(g.approval));
  }

  vaccinationStages(): VaccinationStage[] {
    return isVisible(EDUCATION_APPROVAL) ? VACCINATION_STAGES : [];
  }

  trimesters(): Trimester[] {
    return isVisible(EDUCATION_APPROVAL) ? TRIMESTERS : [];
  }

  milestones(): Milestone[] {
    return isVisible(EDUCATION_APPROVAL) ? MILESTONES : [];
  }
}
