import { Article, ArticleReview } from '../core/models/content.models';

/**
 * Draft educational articles. Reviewer and last-reviewed date stay null until a doctor
 * actually reviews the article; drafts are hidden from the production build.
 */
const UNREVIEWED: ArticleReview = {
  status: 'draft',
  reviewer: null,
  lastReviewed: null,
  source: 'Drafted for the website from general guidance',
};

export const ARTICLES: Article[] = [
  {
    slug: 'first-antenatal-visit',
    category: 'pregnancy',
    readingMinutes: 4,
    title: { en: 'Preparing for your first antenatal visit', or: 'ପ୍ରଥମ ପ୍ରସବପୂର୍ବ ପରିଦର୍ଶନ ପାଇଁ ପ୍ରସ୍ତୁତି' },
    summary: {
      en: 'What happens at the first pregnancy check-up, and what to bring along.',
      or: 'ପ୍ରଥମ ଗର୍ଭାବସ୍ଥା ଯାଞ୍ଚରେ କ’ଣ ହୁଏ ଏବଂ କ’ଣ ସାଙ୍ଗରେ ନେବେ।',
    },
    review: UNREVIEWED,
    sections: [
      {
        heading: { en: 'Why the first visit matters', or: 'ପ୍ରଥମ ପରିଦର୍ଶନ କାହିଁକି ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ' },
        paragraphs: [
          {
            en: 'Your first antenatal visit sets the foundation for the months ahead. Your doctor will learn about your health and history, and plan the check-ups and tests that suit you.',
            or: 'ପ୍ରଥମ ପ୍ରସବପୂର୍ବ ପରିଦର୍ଶନ ଆଗାମୀ ମାସଗୁଡ଼ିକର ମୂଳଦୁଆ। ଡାକ୍ତର ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଓ ଇତିହାସ ବିଷୟରେ ଜାଣିବେ ଏବଂ ଆପଣଙ୍କ ପାଇଁ ଉପଯୁକ୍ତ ଯାଞ୍ଚ ଓ ପରୀକ୍ଷା ଯୋଜନା କରିବେ।',
          },
        ],
      },
      {
        heading: { en: 'What to bring', or: 'କ’ଣ ଆଣିବେ' },
        bullets: [
          { en: 'The date of the first day of your last period', or: 'ଶେଷ ଋତୁସ୍ରାବର ପ୍ରଥମ ଦିନର ତାରିଖ' },
          { en: 'Any pregnancy test or scan reports', or: 'ଗର୍ଭାବସ୍ଥା ପରୀକ୍ଷା କିମ୍ବା ସ୍କାନ୍ ରିପୋର୍ଟ' },
          { en: 'A list of medicines and supplements you take', or: 'ଆପଣ ନେଉଥିବା ଔଷଧ ଓ ସପ୍ଲିମେଣ୍ଟର ତାଲିକା' },
          { en: 'Details of past pregnancies or health conditions', or: 'ପୂର୍ବ ଗର୍ଭାବସ୍ଥା କିମ୍ବା ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟାର ବିବରଣୀ' },
        ],
      },
      {
        heading: { en: 'Questions you might ask', or: 'ଆପଣ ପଚାରିପାରୁଥିବା ପ୍ରଶ୍ନ' },
        paragraphs: [
          {
            en: 'It helps to write questions down beforehand — about diet, work, travel, exercise or anything that worries you. No question is too small.',
            or: 'ଖାଦ୍ୟ, କାମ, ଯାତ୍ରା, ବ୍ୟାୟାମ କିମ୍ବା ଚିନ୍ତାର ଯେକୌଣସି ବିଷୟରେ ପ୍ରଶ୍ନ ଆଗରୁ ଲେଖି ରଖିବା ଉପଯୋଗୀ। କୌଣସି ପ୍ରଶ୍ନ ଛୋଟ ନୁହେଁ।',
          },
        ],
      },
    ],
  },
  {
    slug: 'routine-pregnancy-checkups',
    category: 'pregnancy',
    readingMinutes: 4,
    title: { en: 'Understanding routine pregnancy check-ups', or: 'ନିୟମିତ ଗର୍ଭାବସ୍ଥା ଯାଞ୍ଚ ବୁଝିବା' },
    summary: {
      en: 'Why regular check-ups matter and what they usually include.',
      or: 'ନିୟମିତ ଯାଞ୍ଚ କାହିଁକି ଜରୁରୀ ଓ ସେଥିରେ ସାଧାରଣତଃ କ’ଣ ଥାଏ।',
    },
    review: UNREVIEWED,
    sections: [
      {
        heading: { en: 'A rhythm of visits', or: 'ପରିଦର୍ଶନର ଏକ ନିୟମିତ କ୍ରମ' },
        paragraphs: [
          {
            en: 'Check-ups are usually spaced further apart early in pregnancy and become more frequent towards the end. Your doctor will set a schedule that suits your pregnancy.',
            or: 'ଗର୍ଭାବସ୍ଥାର ଆରମ୍ଭରେ ଯାଞ୍ଚ ସାଧାରଣତଃ ଦୂରେଇ ଦୂରେଇ ହୁଏ ଏବଂ ଶେଷ ଆଡ଼କୁ ଅଧିକ ବାରମ୍ବାର ହୁଏ। ଡାକ୍ତର ଆପଣଙ୍କ ପାଇଁ ଉପଯୁକ୍ତ ସୂଚୀ ସ୍ଥିର କରିବେ।',
          },
        ],
      },
      {
        heading: { en: 'What a check-up may include', or: 'ଯାଞ୍ଚରେ କ’ଣ ଥାଇପାରେ' },
        bullets: [
          { en: 'Blood pressure and weight', or: 'ରକ୍ତଚାପ ଓ ଓଜନ' },
          { en: 'Checking your baby’s growth and heartbeat', or: 'ଶିଶୁର ବୃଦ୍ଧି ଓ ହୃଦସ୍ପନ୍ଦନ ଯାଞ୍ଚ' },
          { en: 'Blood and urine tests when advised', or: 'ପରାମର୍ଶ ଅନୁସାରେ ରକ୍ତ ଓ ପରିସ୍ରା ପରୀକ୍ଷା' },
          { en: 'Scans at recommended stages', or: 'ପରାମର୍ଶିତ ପର୍ଯ୍ୟାୟରେ ସ୍କାନ୍' },
        ],
      },
    ],
  },
  {
    slug: 'newborn-feeding-follow-up',
    category: 'newborn',
    readingMinutes: 3,
    title: { en: 'Newborn feeding and follow-up', or: 'ନବଜାତ ଶିଶୁର ସ୍ତନ୍ୟପାନ ଓ ଅନୁସରଣ' },
    summary: {
      en: 'Gentle guidance on feeding in the first weeks and why follow-up visits help.',
      or: 'ପ୍ରଥମ ସପ୍ତାହଗୁଡ଼ିକରେ ସ୍ତନ୍ୟପାନ ବିଷୟରେ ମାର୍ଗଦର୍ଶନ ଓ ଅନୁସରଣ ପରିଦର୍ଶନ କାହିଁକି ସାହାଯ୍ୟ କରେ।',
    },
    review: UNREVIEWED,
    sections: [
      {
        heading: { en: 'Feeding on cue', or: 'ଭୋକର ସଙ୍କେତ ଅନୁସାରେ ଖୁଆଇବା' },
        paragraphs: [
          {
            en: 'Newborns feed often. Early hunger signs include rooting, sucking on hands and stirring — crying is a late sign. Frequent feeding helps establish your milk supply.',
            or: 'ନବଜାତ ଶିଶୁ ବାରମ୍ବାର ପିଅନ୍ତି। ମୁହଁ ବୁଲାଇ ଖୋଜିବା, ହାତ ଚୁଚୁମିବା ଓ ଚଳପ୍ରଚଳ ହେବା ପ୍ରାରମ୍ଭିକ ଭୋକର ସଙ୍କେତ — କାନ୍ଦିବା ଶେଷ ସଙ୍କେତ। ବାରମ୍ବାର ଖୁଆଇବା କ୍ଷୀର ଉତ୍ପାଦନ ବଢ଼ାଏ।',
          },
        ],
      },
      {
        heading: { en: 'Why follow-up visits help', or: 'ଅନୁସରଣ ପରିଦର୍ଶନ କାହିଁକି ସାହାଯ୍ୟ କରେ' },
        paragraphs: [
          {
            en: 'Early follow-up lets the paediatrician check weight, feeding and jaundice, and answer the many questions new parents have.',
            or: 'ପ୍ରାରମ୍ଭିକ ଅନୁସରଣରେ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ଓଜନ, ସ୍ତନ୍ୟପାନ ଓ କାମଳ ଯାଞ୍ଚ କରନ୍ତି ଏବଂ ନୂଆ ବାପାମାଆଙ୍କ ଅନେକ ପ୍ରଶ୍ନର ଉତ୍ତର ଦିଅନ୍ତି।',
          },
        ],
      },
    ],
  },
  {
    slug: 'childhood-vaccination-consultation',
    category: 'child-health',
    readingMinutes: 3,
    title: { en: 'Your child’s vaccination consultation', or: 'ପିଲାର ଟୀକାକରଣ ପରାମର୍ଶ' },
    summary: {
      en: 'How to prepare for vaccination visits and care for your child afterwards.',
      or: 'ଟୀକାକରଣ ପରିଦର୍ଶନ ପାଇଁ କିପରି ପ୍ରସ୍ତୁତ ହେବେ ଓ ପରେ ପିଲାର ଯତ୍ନ କିପରି ନେବେ।',
    },
    review: UNREVIEWED,
    sections: [
      {
        heading: { en: 'Before the visit', or: 'ପରିଦର୍ଶନ ପୂର୍ବରୁ' },
        bullets: [
          { en: 'Bring the vaccination card', or: 'ଟୀକାକରଣ କାର୍ଡ ଆଣନ୍ତୁ' },
          { en: 'Note any illness or previous reactions', or: 'କୌଣସି ଅସୁସ୍ଥତା କିମ୍ବା ପୂର୍ବ ପ୍ରତିକ୍ରିୟା ଲେଖି ରଖନ୍ତୁ' },
          { en: 'Dress your child in clothes that are easy to adjust', or: 'ପିଲାକୁ ସହଜରେ ଖୋଲିହେବା ଭଳି ଲୁଗା ପିନ୍ଧାନ୍ତୁ' },
        ],
      },
      {
        heading: { en: 'Afterwards', or: 'ପରେ' },
        paragraphs: [
          {
            en: 'Mild fever or soreness is common and usually passes quickly. Keep your child comfortable and ask your doctor before giving any medicine.',
            or: 'ହାଲୁକା ଜ୍ୱର କିମ୍ବା ବିନ୍ଧା ସାଧାରଣ ଏବଂ ସାଧାରଣତଃ ଶୀଘ୍ର ଭଲ ହୁଏ। ପିଲାକୁ ଆରାମରେ ରଖନ୍ତୁ ଏବଂ କୌଣସି ଔଷଧ ଦେବା ପୂର୍ବରୁ ଡାକ୍ତରଙ୍କୁ ପଚାରନ୍ତୁ।',
          },
        ],
      },
    ],
  },
  {
    slug: 'monitoring-growth-milestones',
    category: 'child-health',
    readingMinutes: 3,
    title: { en: 'Monitoring growth milestones', or: 'ବୃଦ୍ଧିର ମାଇଲଖୁଣ୍ଟ ଉପରେ ନଜର' },
    summary: {
      en: 'How growth and development are followed over time, and when to ask questions.',
      or: 'ସମୟ ସହ ବୃଦ୍ଧି ଓ ବିକାଶ କିପରି ଅନୁସରଣ କରାଯାଏ ଏବଂ କେବେ ପ୍ରଶ୍ନ ପଚାରିବେ।',
    },
    review: UNREVIEWED,
    sections: [
      {
        heading: { en: 'Growth is a pattern, not a number', or: 'ବୃଦ୍ଧି ଏକ ଧାରା, କେବଳ ଏକ ସଂଖ୍ୟା ନୁହେଁ' },
        paragraphs: [
          {
            en: 'Your paediatrician looks at how height, weight and head size change over time. A single measurement says little on its own — the trend matters more.',
            or: 'ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ଉଚ୍ଚତା, ଓଜନ ଓ ମୁଣ୍ଡର ଆକାର ସମୟ ସହ କିପରି ବଦଳେ ତାହା ଦେଖନ୍ତି। ଗୋଟିଏ ମାପ ନିଜେ କମ୍ କହେ — ଧାରା ଅଧିକ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।',
          },
        ],
      },
      {
        heading: { en: 'When to ask', or: 'କେବେ ପଚାରିବେ' },
        paragraphs: [
          {
            en: 'If your child seems to lose a skill they had, or you feel something is not right, mention it at the next visit — or sooner if you are worried.',
            or: 'ପିଲା ପୂର୍ବରୁ ଶିଖିଥିବା କୌଶଳ ହରାଉଛି ବୋଲି ଲାଗିଲେ, କିମ୍ବା କିଛି ଠିକ୍ ନାହିଁ ବୋଲି ଅନୁଭବ କଲେ, ପରବର୍ତ୍ତୀ ପରିଦର୍ଶନରେ କୁହନ୍ତୁ — ଚିନ୍ତିତ ଥିଲେ ଆଗରୁ।',
          },
        ],
      },
    ],
  },
  {
    slug: 'preparing-for-paediatric-visit',
    category: 'child-health',
    readingMinutes: 3,
    title: { en: 'Preparing for a paediatric visit', or: 'ଶିଶୁରୋଗ ପରିଦର୍ଶନ ପାଇଁ ପ୍ରସ୍ତୁତି' },
    summary: {
      en: 'Simple steps to make your child’s visit calmer and more useful.',
      or: 'ପିଲାର ପରିଦର୍ଶନକୁ ଅଧିକ ଶାନ୍ତ ଓ ଉପଯୋଗୀ କରିବାର ସରଳ ଉପାୟ।',
    },
    review: UNREVIEWED,
    sections: [
      {
        heading: { en: 'Before you go', or: 'ଯିବା ପୂର୍ବରୁ' },
        bullets: [
          { en: 'Note when symptoms started and how they changed', or: 'ଲକ୍ଷଣ କେବେ ଆରମ୍ଭ ହେଲା ଓ କିପରି ବଦଳିଲା ଲେଖି ରଖନ୍ତୁ' },
          { en: 'Bring previous prescriptions and the vaccination card', or: 'ପୂର୍ବ ପ୍ରେସକ୍ରିପସନ୍ ଓ ଟୀକାକରଣ କାର୍ଡ ଆଣନ୍ତୁ' },
          { en: 'Pack a favourite toy, snack or drink', or: 'ପ୍ରିୟ ଖେଳଣା, ଜଳଖିଆ କିମ୍ବା ପାନୀୟ ସାଙ୍ଗରେ ନିଅନ୍ତୁ' },
        ],
      },
      {
        heading: { en: 'Talking with your child', or: 'ପିଲା ସହ କଥାବାର୍ତ୍ତା' },
        paragraphs: [
          {
            en: 'Explain the visit simply and honestly. Older children can be encouraged to ask the doctor their own questions.',
            or: 'ପରିଦର୍ଶନ ବିଷୟରେ ସରଳ ଓ ସତ୍ୟ ଭାବେ ବୁଝାନ୍ତୁ। ବଡ଼ ପିଲାମାନଙ୍କୁ ଡାକ୍ତରଙ୍କୁ ନିଜ ପ୍ରଶ୍ନ ପଚାରିବାକୁ ଉତ୍ସାହିତ କରନ୍ତୁ।',
          },
        ],
      },
    ],
  },
];
