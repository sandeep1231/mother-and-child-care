/** Supported site languages. */
export type Lang = 'en' | 'or';

/** Text in every supported language. Odia text is a draft and needs human review. */
export interface LocalizedText {
  en: string;
  or: string;
}

/**
 * approved — confirmed by the clinic/doctor; safe to publish.
 * pending  — factual detail reported somewhere but not yet confirmed.
 * draft    — written for the site, awaiting doctor/clinic review.
 */
export type ApprovalStatus = 'approved' | 'pending' | 'draft';

export interface Approval {
  status: ApprovalStatus;
  /** Where the information came from. */
  source: string;
  note?: string;
}

/** A single value with its own approval record. */
export interface Approvable<T> {
  value: T;
  approval: Approval;
}

export interface PhoneNumber {
  display: string;
  /** Digits only, with country code, e.g. 916742546694. */
  e164Digits: string;
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface ClinicLocation {
  name: LocalizedText;
  address: LocalizedText;
  hours: LocalizedText;
}

export interface ClinicConfig {
  name: string;
  tagline: LocalizedText;
  promise: LocalizedText;
  /** Locality shown in the top strip — the working location from the brief. */
  locality: LocalizedText;
  facilityType: Approvable<LocalizedText>;
  address: Approvable<LocalizedText>;
  /** Main clinic number — used for the Call button. */
  phone: Approvable<PhoneNumber> | null;
  /** Further appointment numbers, listed on the Contact page. */
  mobiles: Approvable<PhoneNumber[]> | null;
  /** The clinic's own emergency numbers, shown with the national 112 / 108 guidance. */
  emergencyPhones: Approvable<PhoneNumber[]> | null;
  whatsapp: Approvable<PhoneNumber> | null;
  coordinates: Approvable<GeoPoint> | null;
  hours: Approvable<LocalizedText>;
  /** Machine-readable form of `hours` for search engines; published only when `hours` is approved. */
  openingHours: { days: string[]; opens: string; closes: string }[];
  /** How appointments work, e.g. "by appointment only — call after 9 AM or 3 PM". */
  appointmentNote: Approvable<LocalizedText> | null;
  /** Another place where the doctors consult, with its own days and times. */
  alsoAt: Approvable<ClinicLocation> | null;
  whatsappMessage: LocalizedText;
}

export interface Credential {
  label: LocalizedText;
  approval: Approval;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  /** Approved portrait. Until supplied, a neutral labelled placeholder is shown. */
  portrait: Approvable<string> | null;
  displayTitle: Approvable<LocalizedText>;
  speciality: 'womens-health' | 'child-health';
  summary: Approvable<LocalizedText>;
  biography: Approvable<LocalizedText[]>;
  qualifications: Approvable<LocalizedText>;
  expertise: Approvable<LocalizedText[]>;
  /** Where the doctor consults. */
  affiliations: Credential[];
  /** Specialist training, certifications and teaching roles. */
  training: Credential[];
  /** Hidden unless confirmed — never invented. */
  languages: Approvable<LocalizedText> | null;
  registration: Approvable<string> | null;
  experience: Approvable<LocalizedText> | null;
  schemaSpecialty: string;
}

export interface ServiceCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  route: string;
  tone: 'sage' | 'blush' | 'ivory';
  approval: Approval;
}

export interface ContentSection {
  heading: LocalizedText;
  paragraphs?: LocalizedText[];
  bullets?: LocalizedText[];
  callout?: LocalizedText;
}

export type ArticleCategory = 'pregnancy' | 'newborn' | 'child-health' | 'womens-health';

export interface ArticleReview {
  status: ApprovalStatus;
  /** Name of the reviewing doctor — only once a review has actually happened. */
  reviewer: string | null;
  /** ISO date of the last review — only once a review has actually happened. */
  lastReviewed: string | null;
  source: string;
}

export interface Article {
  slug: string;
  category: ArticleCategory;
  title: LocalizedText;
  summary: LocalizedText;
  readingMinutes: number;
  sections: ContentSection[];
  review: ArticleReview;
}

export type FaqTopic = 'clinic' | 'doctors' | 'visit' | 'womens-health' | 'child-health' | 'emergency';

export interface Faq {
  id: string;
  topic: FaqTopic;
  question: LocalizedText;
  answer: LocalizedText;
  /** Optional in-site link shown after the answer. */
  link?: { route: string; label: LocalizedText };
  approval: Approval;
}

export interface GalleryImage {
  id: string;
  /** Approved image path, or null while awaiting an approved photograph. */
  src: string | null;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
  approval: Approval;
}

export interface TopicPage {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  icon: string;
  tone: 'sage' | 'blush';
  sections: ContentSection[];
  related: { route: string; label: LocalizedText }[];
  faqTopic?: FaqTopic;
  doctorSlug: string;
  approval: Approval;
}

export interface Milestone {
  age: LocalizedText;
  items: LocalizedText[];
}

export interface VaccinationStage {
  id: string;
  label: LocalizedText;
  points: LocalizedText[];
}

export interface Trimester {
  id: string;
  label: LocalizedText;
  weeks: LocalizedText;
  points: LocalizedText[];
}

export interface BreadcrumbItem {
  label: LocalizedText;
  /** Router path; omit for the current page. */
  route?: string;
}
