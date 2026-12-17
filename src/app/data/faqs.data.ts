import { Approval, Faq } from '../core/models/content.models';

/** Facts about how the website and clinic contact work — safe to publish. */
const SITE: Approval = { status: 'approved', source: 'How this website works' };
/** Health guidance — requires doctor review before publication. */
const CLINICAL: Approval = {
  status: 'draft',
  source: 'General educational guidance drafted for the website',
  note: 'Requires doctor review.',
};
/** Universal emergency guidance (India: 112 emergency, 108 ambulance) — always shown. */
const SAFETY: Approval = { status: 'approved', source: 'National emergency numbers (112, 108)' };

export const FAQS: Faq[] = [
  // Clinic
  {
    id: 'where',
    topic: 'clinic',
    question: { en: 'Where is Mother & Child Care?', or: 'Mother & Child Care କେଉଁଠି ଅଛି?' },
    answer: {
      en: 'Mother & Child Care is at Plot No. 693, 3rd Floor, Behind Silver Streak Restaurant, Saheed Nagar, Bhubaneswar 751007.',
      or: 'Mother & Child Care ପ୍ଲଟ୍ ନଂ. ୬୯୩, ତୃତୀୟ ମହଲା, ସିଲଭର ଷ୍ଟ୍ରିକ୍ ରେଷ୍ଟୁରାଣ୍ଟ ପଛପଟେ, ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର ୭୫୧୦୦୭ ରେ ଅଛି।',
    },
    link: { route: '/contact', label: { en: 'Go to Contact', or: 'ଯୋଗାଯୋଗକୁ ଯାଆନ୍ତୁ' } },
    approval: SITE,
  },
  {
    id: 'contact',
    topic: 'clinic',
    question: { en: 'How do I contact the clinic?', or: 'କ୍ଲିନିକ୍ ସହ କିପରି ଯୋଗାଯୋଗ କରିବି?' },
    answer: {
      en: 'Call 0674 254 6694, 92378 59853 or 72058 85417. Calls for appointments are taken after 9:00 AM and after 3:00 PM. The doctors do not give consultations over the phone.',
      or: '୦୬୭୪ ୨୫୪ ୬୬୯୪, ୯୨୩୭୮ ୫୯୮୫୩ କିମ୍ବା ୭୨୦୫୮ ୮୫୪୧୭ କୁ କଲ୍ କରନ୍ତୁ। ଆପଏଣ୍ଟମେଣ୍ଟ ପାଇଁ ସକାଳ ୯:୦୦ ପରେ ଓ ଅପରାହ୍ନ ୩:୦୦ ପରେ କଲ୍ ଗ୍ରହଣ କରାଯାଏ। ଡାକ୍ତର ଫୋନରେ ପରାମର୍ଶ ଦିଅନ୍ତି ନାହିଁ।',
    },
    link: { route: '/contact', label: { en: 'Go to Contact', or: 'ଯୋଗାଯୋଗକୁ ଯାଆନ୍ତୁ' } },
    approval: SITE,
  },
  {
    id: 'hours',
    topic: 'clinic',
    question: { en: 'What are the consultation hours?', or: 'ପରାମର୍ଶ ସମୟ କ’ଣ?' },
    answer: {
      en: 'At the clinic: Monday, Tuesday and Wednesday, 10:30 AM – 1:00 PM and 5:00 PM – 7:30 PM. The doctors also consult at Jagannath Hospital, near Rupali Square, on Thursday, Friday and Saturday, 10:30 AM – 1:00 PM and 5:00 PM – 7:00 PM. Closed on Sunday.',
      or: 'କ୍ଲିନିକରେ: ସୋମ, ମଙ୍ଗଳ ଓ ବୁଧବାର, ସକାଳ ୧୦:୩୦ – ଅପରାହ୍ନ ୧:୦୦ ଏବଂ ସନ୍ଧ୍ୟା ୫:୦୦ – ୭:୩୦। ଡାକ୍ତରମାନେ ଗୁରୁ, ଶୁକ୍ର ଓ ଶନିବାର ରୂପାଳି ଛକ ନିକଟ ଜଗନ୍ନାଥ ହସ୍ପିଟାଲରେ ମଧ୍ୟ ସକାଳ ୧୦:୩୦ – ଅପରାହ୍ନ ୧:୦୦ ଏବଂ ସନ୍ଧ୍ୟା ୫:୦୦ – ୭:୦୦ ପରାମର୍ଶ ଦିଅନ୍ତି। ରବିବାର ବନ୍ଦ।',
    },
    link: { route: '/contact', label: { en: 'Go to Contact', or: 'ଯୋଗାଯୋଗକୁ ଯାଆନ୍ତୁ' } },
    approval: SITE,
  },
  {
    id: 'booking',
    topic: 'clinic',
    question: { en: 'Can I book an appointment online?', or: 'ମୁଁ ଅନଲାଇନରେ ଆପଏଣ୍ଟମେଣ୍ଟ ବୁକ୍ କରିପାରିବି କି?' },
    answer: {
      en: 'Not through this website. Consultation is by appointment only — please call 0674 254 6694, 92378 59853 or 72058 85417 after 9:00 AM or after 3:00 PM to book.',
      or: 'ଏହି ୱେବସାଇଟ ମାଧ୍ୟମରେ ନୁହେଁ। କେବଳ ଆପଏଣ୍ଟମେଣ୍ଟ ମାଧ୍ୟମରେ ପରାମର୍ଶ — ବୁକ୍ କରିବା ପାଇଁ ଦୟାକରି ସକାଳ ୯:୦୦ ପରେ କିମ୍ବା ଅପରାହ୍ନ ୩:୦୦ ପରେ ୦୬୭୪ ୨୫୪ ୬୬୯୪, ୯୨୩୭୮ ୫୯୮୫୩ କିମ୍ବା ୭୨୦୫୮ ୮୫୪୧୭ କୁ କଲ୍ କରନ୍ତୁ।',
    },
    approval: SITE,
  },
  // Doctors
  {
    id: 'who',
    topic: 'doctors',
    question: { en: 'Who are the doctors at Mother & Child Care?', or: 'Mother & Child Care ରେ କେଉଁ ଡାକ୍ତର ଅଛନ୍ତି?' },
    answer: {
      en: 'Dr. Sanghamitra Satapathy, Obstetrician & Gynaecologist (MD, Diploma in Laparoscopy; 24 years of experience), cares for women’s health and pregnancy. Dr. Bishwajit Mishra, Consultant Paediatrician and Professor of Paediatrics at Hi-Tech Medical College (MD, Gold Medalist; 25 years of experience), cares for newborns and children.',
      or: 'ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞ ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ (MD, ଲାପ୍ରୋସ୍କୋପିରେ ଡିପ୍ଲୋମା; ୨୪ ବର୍ଷର ଅଭିଜ୍ଞତା) ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ ଓ ଗର୍ଭାବସ୍ଥାର ଯତ୍ନ ନିଅନ୍ତି। ପରାମର୍ଶଦାତା ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ତଥା ହାଇଟେକ୍ ମେଡିକାଲ କଲେଜର ଶିଶୁରୋଗ ପ୍ରଫେସର ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର (MD, ସ୍ୱର୍ଣ୍ଣପଦକ ପ୍ରାପ୍ତ; ୨୫ ବର୍ଷର ଅଭିଜ୍ଞତା) ନବଜାତ ଶିଶୁ ଓ ପିଲାଙ୍କ ଯତ୍ନ ନିଅନ୍ତି।',
    },
    link: { route: '/doctors', label: { en: 'Meet our doctors', or: 'ଆମ ଡାକ୍ତରଙ୍କୁ ଜାଣନ୍ତୁ' } },
    approval: SITE,
  },
  {
    id: 'which-doctor',
    topic: 'doctors',
    question: { en: 'Which doctor should I see?', or: 'ମୁଁ କେଉଁ ଡାକ୍ତରଙ୍କୁ ଦେଖାଇବି?' },
    answer: {
      en: 'For pregnancy, periods, fertility or menopause, see Dr. Satapathy. For your baby or child, see Dr. Mishra. If you are unsure, the clinic can guide you.',
      or: 'ଗର୍ଭାବସ୍ଥା, ଋତୁସ୍ରାବ, ଗର୍ଭଧାରଣ କିମ୍ବା ରଜୋନିବୃତ୍ତି ପାଇଁ ଡା. ଶତପଥୀଙ୍କୁ ଦେଖାନ୍ତୁ। ଶିଶୁ କିମ୍ବା ପିଲା ପାଇଁ ଡା. ମିଶ୍ରଙ୍କୁ ଦେଖାନ୍ତୁ। ନିଶ୍ଚିତ ନଥିଲେ କ୍ଲିନିକ୍ ମାର୍ଗଦର୍ଶନ କରିବ।',
    },
    approval: SITE,
  },
  // Visit
  {
    id: 'bring',
    topic: 'visit',
    question: { en: 'What should I bring to a consultation?', or: 'ପରାମର୍ଶ ପାଇଁ କ’ଣ ଆଣିବି?' },
    answer: {
      en: 'Bring previous prescriptions, reports and scans, a list of current medicines, and — for children — the vaccination card. Writing your questions down beforehand helps too.',
      or: 'ପୂର୍ବ ପ୍ରେସକ୍ରିପସନ୍, ରିପୋର୍ଟ ଓ ସ୍କାନ୍, ଚାଲୁ ଔଷଧର ତାଲିକା ଏବଂ ପିଲାଙ୍କ ପାଇଁ ଟୀକାକରଣ କାର୍ଡ ଆଣନ୍ତୁ। ପ୍ରଶ୍ନ ଆଗରୁ ଲେଖି ରଖିବା ମଧ୍ୟ ସାହାଯ୍ୟ କରେ।',
    },
    approval: SITE,
  },
  {
    id: 'companion',
    topic: 'visit',
    question: { en: 'Can a family member come with me?', or: 'ପରିବାରର ଜଣେ ସଦସ୍ୟ ମୋ ସହ ଆସିପାରିବେ କି?' },
    answer: {
      en: 'Yes, you are welcome to bring someone for support.',
      or: 'ହଁ, ସହାୟତା ପାଇଁ ଆପଣ କାହାକୁ ସାଙ୍ଗରେ ଆଣିପାରିବେ।',
    },
    approval: { status: 'pending', source: 'Assumed clinic policy', note: 'Confirm with the clinic.' },
  },
  {
    id: 'records',
    topic: 'visit',
    question: { en: 'Should I send my medical records online?', or: 'ମୁଁ ମୋର ଚିକିତ୍ସା ରେକର୍ଡ ଅନଲାଇନରେ ପଠାଇବି କି?' },
    answer: {
      en: 'No. Please do not send medical records or personal health details through this website or by message. Bring them to your consultation instead.',
      or: 'ନା। ଦୟାକରି ଏହି ୱେବସାଇଟ କିମ୍ବା ମେସେଜ୍ ମାଧ୍ୟମରେ ଚିକିତ୍ସା ରେକର୍ଡ କିମ୍ବା ବ୍ୟକ୍ତିଗତ ସ୍ୱାସ୍ଥ୍ୟ ବିବରଣୀ ପଠାନ୍ତୁ ନାହିଁ। ସେଗୁଡ଼ିକ ପରାମର୍ଶ ସମୟରେ ଆଣନ୍ତୁ।',
    },
    approval: SITE,
  },
  // Women's health
  {
    id: 'when-gynae',
    topic: 'womens-health',
    question: { en: 'When should I see a gynaecologist?', or: 'ମୁଁ କେବେ ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞଙ୍କୁ ଦେଖାଇବି?' },
    answer: {
      en: 'Any time you have a concern about periods, pain, discharge, fertility or menopause — and when planning a pregnancy or once you think you are pregnant.',
      or: 'ଋତୁସ୍ରାବ, ଯନ୍ତ୍ରଣା, ସ୍ରାବ, ଗର୍ଭଧାରଣ କିମ୍ବା ରଜୋନିବୃତ୍ତି ବିଷୟରେ ଚିନ୍ତା ଥିଲେ ଯେକୌଣସି ସମୟରେ — ଏବଂ ଗର୍ଭଧାରଣ ଯୋଜନା କରୁଥିଲେ କିମ୍ବା ଗର୍ଭବତୀ ବୋଲି ଭାବିଲେ।',
    },
    link: { route: '/womens-health', label: { en: 'Women’s health', or: 'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ' } },
    approval: CLINICAL,
  },
  {
    id: 'due-date',
    topic: 'womens-health',
    question: { en: 'How is my due date estimated?', or: 'ମୋ ପ୍ରସବ ତାରିଖ କିପରି ଆକଳନ କରାଯାଏ?' },
    answer: {
      en: 'A common estimate adds 280 days to the first day of your last period. Your doctor confirms it, usually with an ultrasound scan.',
      or: 'ଏକ ସାଧାରଣ ଆକଳନରେ ଶେଷ ଋତୁସ୍ରାବର ପ୍ରଥମ ଦିନରେ ୨୮୦ ଦିନ ଯୋଡ଼ାଯାଏ। ଡାକ୍ତର ସାଧାରଣତଃ ଅଲଟ୍ରାସାଉଣ୍ଡ ସାହାଯ୍ୟରେ ଏହା ନିଶ୍ଚିତ କରନ୍ତି।',
    },
    link: { route: '/pregnancy-journey', label: { en: 'Due-date calculator', or: 'ପ୍ରସବ ତାରିଖ ହିସାବ' } },
    approval: CLINICAL,
  },
  // Child health
  {
    id: 'first-checkup',
    topic: 'child-health',
    question: { en: 'When is my baby’s first check-up?', or: 'ମୋ ଶିଶୁର ପ୍ରଥମ ଯାଞ୍ଚ କେବେ?' },
    answer: {
      en: 'Your paediatrician will advise when to bring your baby after birth. Early visits check feeding, weight and jaundice.',
      or: 'ଜନ୍ମ ପରେ ଶିଶୁକୁ କେବେ ଆଣିବେ, ଆପଣଙ୍କ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ କହିବେ। ପ୍ରାରମ୍ଭିକ ପରିଦର୍ଶନରେ ସ୍ତନ୍ୟପାନ, ଓଜନ ଓ କାମଳ ଯାଞ୍ଚ ହୁଏ।',
    },
    link: { route: '/newborn-care', label: { en: 'Newborn care', or: 'ନବଜାତ ଶିଶୁ ଯତ୍ନ' } },
    approval: CLINICAL,
  },
  {
    id: 'vaccine-schedule',
    topic: 'child-health',
    question: { en: 'Where can I find the vaccination schedule?', or: 'ଟୀକାକରଣ ସୂଚୀ କେଉଁଠି ପାଇବି?' },
    answer: {
      en: 'Your paediatrician sets your child’s schedule — please follow the schedule and vaccination card they give you. The Vaccination page explains why vaccines matter and how to prepare.',
      or: 'ଆପଣଙ୍କ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ପିଲାର ସୂଚୀ ସ୍ଥିର କରନ୍ତି — ଦୟାକରି ସେମାନେ ଦେଇଥିବା ସୂଚୀ ଓ ଟୀକାକରଣ କାର୍ଡ ଅନୁସରଣ କରନ୍ତୁ। ଟୀକାକରଣ ପୃଷ୍ଠାରେ ଟୀକାର ଗୁରୁତ୍ୱ ଓ ପ୍ରସ୍ତୁତି ବିଷୟରେ ଜାଣନ୍ତୁ।',
    },
    link: { route: '/vaccination', label: { en: 'Vaccination', or: 'ଟୀକାକରଣ' } },
    approval: SITE,
  },
  // Emergency
  {
    id: 'emergency',
    topic: 'emergency',
    question: { en: 'What should I do in an emergency?', or: 'ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତିରେ ମୁଁ କ’ଣ କରିବି?' },
    answer: {
      en: 'Do not wait for a clinic consultation. Call 112 (emergency) or 108 (ambulance), or go to the nearest hospital emergency department immediately.',
      or: 'କ୍ଲିନିକ୍ ପରାମର୍ଶ ପାଇଁ ଅପେକ୍ଷା କରନ୍ତୁ ନାହିଁ। ତୁରନ୍ତ ୧୧୨ (ଜରୁରୀକାଳୀନ) କିମ୍ବା ୧୦୮ (ଆମ୍ବୁଲାନ୍ସ) କୁ କଲ୍ କରନ୍ତୁ, କିମ୍ବା ନିକଟତମ ହସ୍ପିଟାଲର ଜରୁରୀକାଳୀନ ବିଭାଗକୁ ଯାଆନ୍ତୁ।',
    },
    approval: SAFETY,
  },
  {
    id: 'is-chat',
    topic: 'emergency',
    question: { en: 'Can this chat assistant give medical advice?', or: 'ଏହି ଚାଟ୍ ସହାୟକ ଚିକିତ୍ସା ପରାମର୍ଶ ଦେଇପାରିବ କି?' },
    answer: {
      en: 'No. It is an automated assistant that answers common questions about the clinic from prepared answers. It is not a doctor and cannot assess symptoms. Nothing you type is sent anywhere or saved.',
      or: 'ନା। ଏହା ଏକ ସ୍ୱୟଂଚାଳିତ ସହାୟକ, ଯାହା ପ୍ରସ୍ତୁତ ଉତ୍ତରରୁ କ୍ଲିନିକ୍ ବିଷୟରେ ସାଧାରଣ ପ୍ରଶ୍ନର ଉତ୍ତର ଦିଏ। ଏହା ଡାକ୍ତର ନୁହେଁ ଏବଂ ଲକ୍ଷଣ ଆକଳନ କରିପାରେ ନାହିଁ। ଆପଣ ଯାହା ଲେଖନ୍ତି ତାହା କେଉଁଠିକୁ ପଠାଯାଏ ନାହିଁ କିମ୍ବା ସଞ୍ଚିତ ହୁଏ ନାହିଁ।',
    },
    approval: SITE,
  },
];
