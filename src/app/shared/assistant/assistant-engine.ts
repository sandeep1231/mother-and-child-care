import { Faq, LocalizedText } from '../../core/models/content.models';

/**
 * Rule-based chat engine for the clinic assistant.
 *
 * Everything runs locally in the browser: no network calls, no AI, no storage.
 * It only ever replies with prepared, approved text — approved FAQs (passed in by
 * the caller, already filtered by approval status) or the fixed replies below.
 */

export type ReplyKind =
  | 'faq'
  | 'emergency'
  | 'medical'
  | 'privacy'
  | 'greeting'
  | 'thanks'
  | 'page'
  | 'fallback';

export interface AssistantLink {
  route: string;
  label: LocalizedText;
}

export interface AssistantReply {
  kind: ReplyKind;
  /** Set when the reply is an approved FAQ answer. */
  faq?: Faq;
  /** Set for replies that are not an FAQ. */
  text?: LocalizedText;
  link?: AssistantLink;
  urgent?: boolean;
  /** Follow-up questions to offer as chips. */
  suggestions: Faq[];
}

// ---------------------------------------------------------------------------
// Matching helpers
// ---------------------------------------------------------------------------

/** Lower-case, strip punctuation (keeping Odia letters and vowel signs), collapse spaces. */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const LATIN = /^[a-z0-9 ]+$/;

/**
 * Latin keywords match at the start of a word, so "vaccin" matches "vaccines" — except very
 * short ones ("ai", "hi", "map"), which must be the whole word. Odia keywords match anywhere,
 * because Odia attaches case endings to the word.
 */
function hasKeyword(text: string, keyword: string): boolean {
  if (!LATIN.test(keyword)) return text.includes(keyword);
  return keyword.length <= 3 ? ` ${text} `.includes(` ${keyword} `) : ` ${text}`.includes(` ${keyword}`);
}

/** Phrases outweigh single words, so "which doctor" beats a lone "doctor". */
function score(text: string, keywords: readonly string[]): number {
  return keywords.reduce((sum, k) => (hasKeyword(text, k) ? sum + (k.includes(' ') ? 3 : 1) : sum), 0);
}

const anyKeyword = (text: string, keywords: readonly string[]) => keywords.some((k) => hasKeyword(text, k));

// ---------------------------------------------------------------------------
// Vocabulary
// ---------------------------------------------------------------------------

const EMERGENCY_WORDS = [
  'emergency',
  'urgent',
  'ambulance',
  'bleeding',
  'unconscious',
  'faint',
  'not breathing',
  'cant breathe',
  'breathless',
  'difficulty breathing',
  'trouble breathing',
  'seizure',
  'convuls',
  'fits',
  'accident',
  'poison',
  'water broke',
  'water broken',
  'labour pain',
  'labor pain',
  'severe pain',
  'ଜରୁରୀ',
  'ରକ୍ତସ୍ରାବ',
  'ଅଚେତ',
  'ଆମ୍ବୁଲାନ୍ସ',
  'ଦୁର୍ଘଟଣା',
  'ଶ୍ୱାସ',
  'ପ୍ରସବ ଯନ୍ତ୍ରଣା',
] as const;

const MEDICAL_WORDS = [
  'fever',
  'temperature',
  'cough',
  'cold',
  'vomit',
  'diarrh',
  'loose motion',
  'rash',
  'pain',
  'ache',
  'infection',
  'symptom',
  'medicine',
  'medication',
  'dose',
  'dosage',
  'tablet',
  'syrup',
  'antibiotic',
  'treatment for',
  'diagnos',
  'is it normal',
  'is this normal',
  'ଜ୍ୱର',
  'କାଶ',
  'ଥଣ୍ଡା',
  'ବାନ୍ତି',
  'ଝାଡ଼ା',
  'ଯନ୍ତ୍ରଣା',
  'ଔଷଧ',
  'ଲକ୍ଷଣ',
  'ସଂକ୍ରମଣ',
] as const;

const GREETING_WORDS = ['hi', 'hii', 'hello', 'hey', 'namaste', 'namaskar', 'good morning', 'good afternoon', 'good evening', 'ନମସ୍କାର', 'ନମସ୍ତେ'] as const;
const THANKS_WORDS = ['thank', 'thanks', 'thx', 'dhanyabad', 'dhanyavad', 'ଧନ୍ୟବାଦ'] as const;

/** Keywords for each approved FAQ, by id. FAQs without an entry match on their question text only. */
const FAQ_KEYWORDS: Record<string, readonly string[]> = {
  where: ['where', 'location', 'locat', 'address', 'direction', 'map', 'maps', 'saheed', 'sahid', 'how to reach', 'how do i reach', 'କେଉଁଠି', 'ଠିକଣା', 'ସହିଦ', 'ରାସ୍ତା'],
  contact: ['contact', 'phone', 'call', 'number', 'mobile', 'whatsapp', 'email', 'reach', 'ଯୋଗାଯୋଗ', 'ଫୋନ୍', 'କଲ୍', 'ନମ୍ବର', 'ହ୍ୱାଟସଆପ'],
  hours: ['timing', 'hours', 'open', 'opening', 'close', 'closed', 'sunday', 'monday', 'saturday', 'days', 'what time', 'jagannath', 'ସମୟ', 'ଖୋଲା', 'ବନ୍ଦ', 'ରବିବାର', 'ଜଗନ୍ନାଥ'],
  booking: ['book', 'appointment', 'slot', 'online booking', 'ବୁକ୍', 'ବୁକିଂ', 'ଆପଏଣ୍ଟମେଣ୍ଟ'],
  who: ['doctor', 'doctors', 'specialist', 'who works', 'staff', 'ଡାକ୍ତର', 'ବିଶେଷଜ୍ଞ'],
  'which-doctor': ['which doctor', 'whom should', 'who should i see', 'should i see', 'right doctor', 'kis doctor', 'କେଉଁ ଡାକ୍ତର', 'କାହାକୁ ଦେଖାଇବି'],
  bring: ['bring', 'carry', 'prepare', 'preparing', 'what to take', 'first visit', 'documents', 'prescription', 'ଆଣିବି', 'ଆଣିବା', 'ପ୍ରସ୍ତୁତ', 'ପ୍ରେସକ୍ରିପସନ୍'],
  records: ['send', 'upload', 'records', 'share my', 'online records', 'ପଠାଇ', 'ରେକର୍ଡ'],
  'vaccine-schedule': ['vaccin', 'immunis', 'immuniz', 'shot', 'jab', 'ଟୀକା'],
  emergency: ['emergency', 'ଜରୁରୀ'],
  'is-chat': ['are you a bot', 'are you human', 'are you real', 'are you ai', 'who are you', 'bot', 'robot', 'ai', 'human', 'real person', 'medical advice', 'chatbot', 'ତୁମେ କିଏ', 'ଆପଣ କିଏ'],
};

interface PageIntent {
  keywords: readonly string[];
  text: LocalizedText;
  link: AssistantLink;
}

/** Signposts to pages on this site, for topics the FAQs do not cover directly. */
const PAGE_INTENTS: readonly PageIntent[] = [
  {
    keywords: ['satpathy', 'satapathy', 'sanghamitra', 'laparoscop', 'high risk', 'gynaec', 'gynec', 'obstetric', 'ଶତପଥୀ', 'ସଂଘମିତ୍ରା', 'ସ୍ତ୍ରୀରୋଗ'],
    text: {
      en: 'Dr. Sanghamitra Satapathy is our Obstetrician & Gynaecologist — MD (Obstetrics & Gynaecology) with a Diploma in Laparoscopy (Verona) and 24 years of experience. Her key areas are laparoscopy, high-risk obstetrics, infertility and overall women’s health.',
      or: 'ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ ଆମର ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞ — MD (ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ), ଲାପ୍ରୋସ୍କୋପିରେ ଡିପ୍ଲୋମା (ଭେରୋନା) ଏବଂ ୨୪ ବର୍ଷର ଅଭିଜ୍ଞତା। ତାଙ୍କ ମୁଖ୍ୟ କ୍ଷେତ୍ର ଲାପ୍ରୋସ୍କୋପି, ଉଚ୍ଚ ଆଶଙ୍କାଯୁକ୍ତ ପ୍ରସୂତି, ବନ୍ଧ୍ୟତା ଓ ସାମଗ୍ରିକ ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ।',
    },
    link: { route: '/doctors/sanghamitra-satpathy', label: { en: 'View profile', or: 'ପ୍ରୋଫାଇଲ୍ ଦେଖନ୍ତୁ' } },
  },
  {
    keywords: ['mishra', 'biswajit', 'bishwajit', 'neonat', 'critical care', 'nicu', 'paediatric', 'pediatric', 'ମିଶ୍ର', 'ବିଶ୍ୱଜିତ୍', 'ଶିଶୁରୋଗ'],
    text: {
      en: 'Dr. Bishwajit Mishra is our Consultant Paediatrician and Professor of Paediatrics at Hi-Tech Medical College — MD (Paediatrics), SCB Medical College, Gold Medalist, with 25 years of experience. His key areas are general paediatrics, vaccination, neonatology and critical care.',
      or: 'ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର ଆମର ପରାମର୍ଶଦାତା ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ତଥା ହାଇଟେକ୍ ମେଡିକାଲ କଲେଜର ଶିଶୁରୋଗ ପ୍ରଫେସର — MD (ଶିଶୁରୋଗ), SCB ମେଡିକାଲ କଲେଜ, ସ୍ୱର୍ଣ୍ଣପଦକ ପ୍ରାପ୍ତ, ୨୫ ବର୍ଷର ଅଭିଜ୍ଞତା ସହ। ତାଙ୍କ ମୁଖ୍ୟ କ୍ଷେତ୍ର ସାଧାରଣ ଶିଶୁରୋଗ, ଟୀକାକରଣ, ନବଜାତ ଶିଶୁ ଚିକିତ୍ସା ଓ ଗୁରୁତର ଯତ୍ନ।',
    },
    link: { route: '/doctors/biswajit-mishra', label: { en: 'View profile', or: 'ପ୍ରୋଫାଇଲ୍ ଦେଖନ୍ତୁ' } },
  },
  {
    keywords: ['pregnan', 'due date', 'trimester', 'antenatal', 'prenatal', 'expecting', 'ଗର୍ଭ', 'ପ୍ରସବ ତାରିଖ'],
    text: {
      en: 'Our Pregnancy journey page walks through each trimester and includes a due-date calculator. For care during pregnancy, Dr. Sanghamitra Satapathy can help.',
      or: 'ଆମ ଗର୍ଭାବସ୍ଥା ଯାତ୍ରା ପୃଷ୍ଠାରେ ପ୍ରତ୍ୟେକ ତ୍ରୈମାସିକ ବିଷୟରେ ସୂଚନା ଓ ପ୍ରସବ ତାରିଖ ହିସାବ ଅଛି। ଗର୍ଭାବସ୍ଥାରେ ଯତ୍ନ ପାଇଁ ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ ସାହାଯ୍ୟ କରିପାରିବେ।',
    },
    link: { route: '/pregnancy-journey', label: { en: 'Pregnancy journey', or: 'ଗର୍ଭାବସ୍ଥା ଯାତ୍ରା' } },
  },
  {
    keywords: ['period', 'menstru', 'pcos', 'pcod', 'fertil', 'menopaus', 'women', 'womens health', 'ଋତୁସ୍ରାବ', 'ମହିଳା', 'ରଜୋନିବୃତ୍ତି'],
    text: {
      en: 'For periods, fertility, menopause and other women’s health concerns, see our Women’s health page — Dr. Sanghamitra Satapathy looks after these.',
      or: 'ଋତୁସ୍ରାବ, ଗର୍ଭଧାରଣ, ରଜୋନିବୃତ୍ତି ଓ ଅନ୍ୟ ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟ ପାଇଁ ଆମ ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ ପୃଷ୍ଠା ଦେଖନ୍ତୁ — ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ ଏସବୁର ଯତ୍ନ ନିଅନ୍ତି।',
    },
    link: { route: '/womens-health', label: { en: 'Women’s health', or: 'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ' } },
  },
  {
    keywords: ['newborn', 'new born', 'breastfeed', 'breast feed', 'feeding', 'jaundice', 'ନବଜାତ', 'ସ୍ତନ୍ୟପାନ', 'କାମଳ'],
    text: {
      en: 'Our Newborn care page covers the first weeks with your baby. Dr. Bishwajit Mishra cares for newborns.',
      or: 'ଆମ ନବଜାତ ଶିଶୁ ଯତ୍ନ ପୃଷ୍ଠାରେ ଶିଶୁ ସହ ପ୍ରଥମ ସପ୍ତାହ ବିଷୟରେ ସୂଚନା ଅଛି। ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର ନବଜାତ ଶିଶୁଙ୍କ ଯତ୍ନ ନିଅନ୍ତି।',
    },
    link: { route: '/newborn-care', label: { en: 'Newborn care', or: 'ନବଜାତ ଶିଶୁ ଯତ୍ନ' } },
  },
  {
    keywords: ['growth', 'milestone', 'development', 'height', 'weight', 'ବୃଦ୍ଧି', 'ବିକାଶ', 'ମାଇଲଖୁଣ୍ଟ'],
    text: {
      en: 'Our Growth & development page explains common milestones as children grow. Dr. Bishwajit Mishra can review your child’s growth.',
      or: 'ଆମ ବୃଦ୍ଧି ଓ ବିକାଶ ପୃଷ୍ଠାରେ ପିଲା ବଢ଼ିବା ସହ ସାଧାରଣ ମାଇଲଖୁଣ୍ଟ ବିଷୟରେ ସୂଚନା ଅଛି। ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର ଆପଣଙ୍କ ପିଲାର ବୃଦ୍ଧି ଯାଞ୍ଚ କରିପାରିବେ।',
    },
    link: { route: '/growth-development', label: { en: 'Growth & development', or: 'ବୃଦ୍ଧି ଓ ବିକାଶ' } },
  },
  {
    keywords: ['baby', 'babies', 'child', 'children', 'kid', 'kids', 'infant', 'toddler', 'son', 'daughter', 'ଶିଶୁ', 'ପିଲା', 'ପୁଅ', 'ଝିଅ'],
    text: {
      en: 'For babies and children, Dr. Bishwajit Mishra, our Consultant Paediatrician, can help. Our Child health page has more.',
      or: 'ଶିଶୁ ଓ ପିଲାଙ୍କ ପାଇଁ ଆମର ପରାମର୍ଶଦାତା ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର ସାହାଯ୍ୟ କରିପାରିବେ। ଅଧିକ ପାଇଁ ଆମ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ ପୃଷ୍ଠା ଦେଖନ୍ତୁ।',
    },
    link: { route: '/child-health', label: { en: 'Child health', or: 'ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ' } },
  },
  {
    keywords: ['article', 'reading', 'learn more', 'blog', 'resource', 'tips', 'ପ୍ରବନ୍ଧ', 'ସମ୍ବଳ'],
    text: {
      en: 'Our Resources page gathers care topics for every stage, plus answers to common questions.',
      or: 'ଆମ ସମ୍ବଳ ପୃଷ୍ଠାରେ ପ୍ରତ୍ୟେକ ପର୍ଯ୍ୟାୟ ପାଇଁ ଯତ୍ନ ବିଷୟ ଓ ସାଧାରଣ ପ୍ରଶ୍ନର ଉତ୍ତର ଅଛି।',
    },
    link: { route: '/resources', label: { en: 'Resources', or: 'ସମ୍ବଳ' } },
  },
];

// ---------------------------------------------------------------------------
// Fixed replies
// ---------------------------------------------------------------------------

const CONTACT_LINK: AssistantLink = { route: '/contact', label: { en: 'Go to Contact', or: 'ଯୋଗାଯୋଗକୁ ଯାଆନ୍ତୁ' } };

export const WELCOME: LocalizedText = {
  en: 'Namaste! I’m the Mother & Child Care assistant. Ask me about the clinic, our doctors or preparing for a visit — or pick a topic below.',
  or: 'ନମସ୍କାର! ମୁଁ Mother & Child Care ସହାୟକ। କ୍ଲିନିକ୍, ଆମ ଡାକ୍ତର କିମ୍ବା ପରାମର୍ଶ ପାଇଁ ପ୍ରସ୍ତୁତି ବିଷୟରେ ପଚାରନ୍ତୁ — କିମ୍ବା ତଳେ ଏକ ବିଷୟ ବାଛନ୍ତୁ।',
};

export const TOPIC_INTRO: LocalizedText = {
  en: 'Here are some common questions — tap one to see the answer.',
  or: 'ଏଠାରେ କିଛି ସାଧାରଣ ପ୍ରଶ୍ନ ଅଛି — ଉତ୍ତର ଦେଖିବାକୁ ଗୋଟିଏ ବାଛନ୍ତୁ।',
};

const EMERGENCY_TEXT: LocalizedText = {
  en: 'If this is an emergency, please don’t wait. Call 112 (emergency) or 108 (ambulance), or go to the nearest hospital emergency department now.',
  or: 'ଏହା ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତି ହୋଇଥିଲେ ଦୟାକରି ଅପେକ୍ଷା କରନ୍ତୁ ନାହିଁ। ଏବେ ୧୧୨ (ଜରୁରୀକାଳୀନ) କିମ୍ବା ୧୦୮ (ଆମ୍ବୁଲାନ୍ସ) କୁ କଲ୍ କରନ୍ତୁ, କିମ୍ବା ନିକଟତମ ହସ୍ପିଟାଲର ଜରୁରୀକାଳୀନ ବିଭାଗକୁ ଯାଆନ୍ତୁ।',
};

const MEDICAL_TEXT: LocalizedText = {
  en: 'I can’t assess symptoms or suggest medicines — only a doctor can do that safely. For pregnancy and women’s health, Dr. Sanghamitra Satapathy can help; for babies and children, Dr. Bishwajit Mishra. Please contact the clinic to enquire about a consultation. If it feels urgent, call 112 or 108.',
  or: 'ମୁଁ ଲକ୍ଷଣ ଆକଳନ କିମ୍ବା ଔଷଧ ପରାମର୍ଶ ଦେଇପାରିବି ନାହିଁ — ଏହା କେବଳ ଡାକ୍ତର ସୁରକ୍ଷିତ ଭାବେ କରିପାରିବେ। ଗର୍ଭାବସ୍ଥା ଓ ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ ପାଇଁ ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ, ଏବଂ ଶିଶୁ ଓ ପିଲାଙ୍କ ପାଇଁ ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର ସାହାଯ୍ୟ କରିପାରିବେ। ପରାମର୍ଶ ବିଷୟରେ ପଚାରିବା ପାଇଁ ଦୟାକରି କ୍ଲିନିକ୍ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ। ଜରୁରୀ ମନେହେଲେ ୧୧୨ କିମ୍ବା ୧୦୮ କୁ କଲ୍ କରନ୍ତୁ।',
};

const PRIVACY_TEXT: LocalizedText = {
  en: 'For your privacy, please don’t type phone numbers, email addresses or health details here. This chat runs only in your browser — nothing is sent to the clinic or saved. To reach the clinic, please use the Contact page.',
  or: 'ଆପଣଙ୍କ ଗୋପନୀୟତା ପାଇଁ ଦୟାକରି ଏଠାରେ ଫୋନ୍ ନମ୍ବର, ଇମେଲ୍ କିମ୍ବା ସ୍ୱାସ୍ଥ୍ୟ ବିବରଣୀ ଲେଖନ୍ତୁ ନାହିଁ। ଏହି ଚାଟ୍ କେବଳ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ଚାଲେ — କିଛି ବି କ୍ଲିନିକ୍‌କୁ ପଠାଯାଏ ନାହିଁ କିମ୍ବା ସଞ୍ଚିତ ହୁଏ ନାହିଁ। କ୍ଲିନିକ୍ ସହ ଯୋଗାଯୋଗ ପାଇଁ ଦୟାକରି ଯୋଗାଯୋଗ ପୃଷ୍ଠା ବ୍ୟବହାର କରନ୍ତୁ।',
};

const GREETING_TEXT: LocalizedText = {
  en: 'Hello! How can I help you today? You can ask things like “Where is the clinic?” or “Which doctor should I see?”',
  or: 'ନମସ୍କାର! ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି? ଆପଣ “କ୍ଲିନିକ୍ କେଉଁଠି?” କିମ୍ବା “ମୁଁ କେଉଁ ଡାକ୍ତରଙ୍କୁ ଦେଖାଇବି?” ଭଳି ପ୍ରଶ୍ନ ପଚାରିପାରିବେ।',
};

const THANKS_TEXT: LocalizedText = {
  en: 'You’re welcome! Is there anything else I can help with?',
  or: 'ସ୍ୱାଗତ! ଆଉ କିଛି ସାହାଯ୍ୟ ଦରକାର କି?',
};

const FALLBACK_TEXT: LocalizedText = {
  en: 'Sorry, I don’t have an answer for that. I can help with clinic details, our doctors and preparing for a visit — try one of these, or contact the clinic directly.',
  or: 'କ୍ଷମା କରନ୍ତୁ, ଏହାର ଉତ୍ତର ମୋ ପାଖରେ ନାହିଁ। ମୁଁ କ୍ଲିନିକ୍ ବିବରଣୀ, ଆମ ଡାକ୍ତର ଓ ପରାମର୍ଶ ପାଇଁ ପ୍ରସ୍ତୁତି ବିଷୟରେ ସାହାଯ୍ୟ କରିପାରିବି — ଏଥିରୁ ଗୋଟିଏ ବାଛନ୍ତୁ, କିମ୍ବା ସିଧାସଳଖ କ୍ଲିନିକ୍ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।',
};

// ---------------------------------------------------------------------------
// Reply
// ---------------------------------------------------------------------------

/** Phone numbers (7+ digits, spaces/dashes allowed) or email addresses. */
function looksPersonal(raw: string): boolean {
  const digits = raw.replace(/[\s\-().+]/g, '');
  return /\d{7,}/.test(digits) || /[^\s@]+@[^\s@]+\.[^\s@]+/.test(raw);
}

/** The clinic name is in several questions; it says nothing about intent. */
const BRAND_WORDS = new Set(['mother', 'child', 'care']);

/** Typing (most of) an FAQ's own question picks that FAQ. */
function questionOverlap(text: string, faq: Faq): number {
  let best = 0;
  for (const q of [faq.question.en, faq.question.or]) {
    const question = normalize(q);
    if (question === text) return 10;
    const words = question.split(' ').filter((w) => w.length > 3 && !BRAND_WORDS.has(w));
    const ratio = words.length ? words.filter((w) => text.includes(w)).length / words.length : 0;
    if (ratio >= 0.6) best = Math.max(best, ratio * 2);
  }
  return best;
}

function pick(faqs: readonly Faq[], ids: readonly string[]): Faq[] {
  return ids.map((id) => faqs.find((f) => f.id === id)).filter((f): f is Faq => !!f);
}

/** Related questions to offer after an answer: same topic first, then general clinic questions. */
export function relatedTo(faq: Faq, faqs: readonly Faq[], max = 3): Faq[] {
  const sameTopic = faqs.filter((f) => f.topic === faq.topic && f.id !== faq.id);
  const others = pick(faqs, ['which-doctor', 'bring', 'contact']).filter(
    (f) => f.id !== faq.id && !sameTopic.includes(f),
  );
  return [...sameTopic, ...others].slice(0, max);
}

/**
 * Picks the best prepared reply for a typed message.
 * @param faqs the approved FAQs only — the engine never sees unapproved content.
 */
export function reply(message: string, faqs: readonly Faq[]): AssistantReply {
  const text = normalize(message);
  const emergencyFaq = faqs.find((f) => f.id === 'emergency');
  const starters = pick(faqs, ['where', 'which-doctor', 'bring']);

  if (looksPersonal(message)) {
    return { kind: 'privacy', text: PRIVACY_TEXT, link: CONTACT_LINK, suggestions: pick(faqs, ['contact', 'records']) };
  }

  if (!text) {
    return { kind: 'fallback', text: FALLBACK_TEXT, link: CONTACT_LINK, suggestions: starters };
  }

  // Safety first: possible emergencies always get the emergency guidance.
  if (anyKeyword(text, EMERGENCY_WORDS)) {
    return emergencyFaq
      ? { kind: 'emergency', faq: emergencyFaq, urgent: true, suggestions: [] }
      : { kind: 'emergency', text: EMERGENCY_TEXT, urgent: true, suggestions: [] };
  }

  // Score approved FAQs and page signposts.
  let bestFaq: Faq | undefined;
  let bestFaqScore = 0;
  for (const faq of faqs) {
    const s = score(text, FAQ_KEYWORDS[faq.id] ?? []) + questionOverlap(text, faq);
    if (s > bestFaqScore) {
      bestFaq = faq;
      bestFaqScore = s;
    }
  }
  let bestPage: PageIntent | undefined;
  let bestPageScore = 0;
  for (const intent of PAGE_INTENTS) {
    const s = score(text, intent.keywords);
    if (s > bestPageScore) {
      bestPage = intent;
      bestPageScore = s;
    }
  }

  // Symptom or medicine questions: never answer medically — signpost to the doctors instead,
  // unless the message is clearly about something else (e.g. "which doctor for fever?").
  if (anyKeyword(text, MEDICAL_WORDS) && bestFaq?.id !== 'which-doctor') {
    return { kind: 'medical', text: MEDICAL_TEXT, link: CONTACT_LINK, suggestions: pick(faqs, ['which-doctor', 'emergency']) };
  }

  if (bestFaq && bestFaqScore >= bestPageScore && bestFaqScore > 0) {
    return { kind: 'faq', faq: bestFaq, urgent: bestFaq.topic === 'emergency', suggestions: relatedTo(bestFaq, faqs) };
  }
  if (bestPage && bestPageScore > 0) {
    return { kind: 'page', text: bestPage.text, link: bestPage.link, suggestions: pick(faqs, ['which-doctor', 'contact']) };
  }

  const words = text.split(' ').length;
  if (words <= 5 && anyKeyword(text, THANKS_WORDS)) {
    return { kind: 'thanks', text: THANKS_TEXT, suggestions: [] };
  }
  if (words <= 5 && anyKeyword(text, GREETING_WORDS)) {
    return { kind: 'greeting', text: GREETING_TEXT, suggestions: starters };
  }

  return { kind: 'fallback', text: FALLBACK_TEXT, link: CONTACT_LINK, suggestions: starters };
}
