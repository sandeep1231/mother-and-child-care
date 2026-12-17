import { Approval, TopicPage } from '../core/models/content.models';

/** Educational copy drafted for the site; clinical content requires doctor review. */
const DRAFT: Approval = {
  status: 'draft',
  source: 'Drafted for the website (general educational guidance)',
  note: 'Requires review and approval by the doctor before publication.',
};

export const TOPICS: Record<string, TopicPage> = {
  'womens-health': {
    id: 'womens-health',
    eyebrow: { en: 'Women’s health', or: 'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ' },
    title: { en: 'Caring for every stage of a woman’s life', or: 'ମହିଳାଙ୍କ ଜୀବନର ପ୍ରତିଟି ପର୍ଯ୍ୟାୟର ଯତ୍ନ' },
    intro: {
      en: 'Gynaecological care supports your health from adolescence to menopause. A consultation is a safe, private space to discuss any concern — however small.',
      or: 'ସ୍ତ୍ରୀରୋଗ ଯତ୍ନ କିଶୋରାବସ୍ଥାଠାରୁ ରଜୋନିବୃତ୍ତି ପର୍ଯ୍ୟନ୍ତ ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟର ସହାୟକ। ଯେକୌଣସି ଚିନ୍ତା — ଯେତେ ଛୋଟ ହେଉ ପଛେ — ଆଲୋଚନା ପାଇଁ ପରାମର୍ଶ ଏକ ସୁରକ୍ଷିତ ଓ ଗୋପନୀୟ ସ୍ଥାନ।',
    },
    icon: 'flower1',
    tone: 'blush',
    doctorSlug: 'sanghamitra-satpathy',
    faqTopic: 'womens-health',
    approval: DRAFT,
    sections: [
      {
        heading: { en: 'Common reasons to visit', or: 'ପରାମର୍ଶ ପାଇଁ ସାଧାରଣ କାରଣ' },
        bullets: [
          { en: 'Irregular, painful or heavy periods', or: 'ଅନିୟମିତ, ଯନ୍ତ୍ରଣାଦାୟକ କିମ୍ବା ଅଧିକ ଋତୁସ୍ରାବ' },
          { en: 'PCOS / PCOD', or: 'PCOS / PCOD' },
          { en: 'Questions about fertility or difficulty conceiving', or: 'ଗର୍ଭଧାରଣ ବିଷୟରେ ପ୍ରଶ୍ନ କିମ୍ବା ଗର୍ଭଧାରଣରେ ଅସୁବିଧା' },
          { en: 'Vaginal discharge, itching or infections', or: 'ଯୋନି ସ୍ରାବ, କୁଣ୍ଡେଇ କିମ୍ବା ସଂକ୍ରମଣ' },
          { en: 'Menopause symptoms', or: 'ରଜୋନିବୃତ୍ତିର ଲକ୍ଷଣ' },
          { en: 'Contraception and family planning', or: 'ଗର୍ଭନିରୋଧ ଓ ପରିବାର ଯୋଜନା' },
        ],
      },
      {
        heading: { en: 'Preparing for your consultation', or: 'ପରାମର୍ଶ ପାଇଁ ପ୍ରସ୍ତୁତି' },
        paragraphs: [
          {
            en: 'A little preparation helps you make the most of your time with the doctor.',
            or: 'ଟିକିଏ ପ୍ରସ୍ତୁତି ଡାକ୍ତରଙ୍କ ସହ ସମୟର ପୂର୍ଣ୍ଣ ଉପଯୋଗ କରିବାରେ ସାହାଯ୍ୟ କରେ।',
          },
        ],
        bullets: [
          { en: 'Note the first day of your last period and how regular your cycles are', or: 'ଶେଷ ଋତୁସ୍ରାବର ପ୍ରଥମ ଦିନ ଓ ଚକ୍ର କେତେ ନିୟମିତ ତାହା ଲେଖି ରଖନ୍ତୁ' },
          { en: 'Bring previous reports, scans and prescriptions', or: 'ପୂର୍ବର ରିପୋର୍ଟ, ସ୍କାନ୍ ଓ ପ୍ରେସକ୍ରିପସନ୍ ଆଣନ୍ତୁ' },
          { en: 'List the medicines and supplements you take', or: 'ଆପଣ ନେଉଥିବା ଔଷଧ ଓ ସପ୍ଲିମେଣ୍ଟର ତାଲିକା କରନ୍ତୁ' },
          { en: 'Write down your questions so nothing is forgotten', or: 'କିଛି ଭୁଲିବେ ନାହିଁ ବୋଲି ପ୍ରଶ୍ନଗୁଡ଼ିକ ଲେଖି ରଖନ୍ତୁ' },
          { en: 'You are welcome to bring a family member for support', or: 'ସହାୟତା ପାଇଁ ପରିବାରର ଜଣେ ସଦସ୍ୟଙ୍କୁ ସାଙ୍ଗରେ ଆଣିପାରିବେ' },
        ],
      },
      {
        heading: { en: 'When to seek urgent care', or: 'କେବେ ତୁରନ୍ତ ଚିକିତ୍ସା ନେବେ' },
        callout: {
          en: 'Very heavy bleeding, severe abdominal pain, fainting or high fever need immediate medical attention — please go to the nearest emergency department.',
          or: 'ଅତ୍ୟଧିକ ରକ୍ତସ୍ରାବ, ପେଟରେ ତୀବ୍ର ଯନ୍ତ୍ରଣା, ଚେତା ହରାଇବା କିମ୍ବା ଅଧିକ ଜ୍ୱର ହେଲେ ତୁରନ୍ତ ଚିକିତ୍ସା ଆବଶ୍ୟକ — ଦୟାକରି ନିକଟତମ ଜରୁରୀକାଳୀନ ବିଭାଗକୁ ଯାଆନ୍ତୁ।',
        },
      },
    ],
    related: [
      { route: '/maternity-care', label: { en: 'Maternity care', or: 'ମାତୃତ୍ୱ ଯତ୍ନ' } },
      { route: '/pregnancy-journey', label: { en: 'Pregnancy journey & due-date calculator', or: 'ଗର୍ଭାବସ୍ଥାର ଯାତ୍ରା ଓ ପ୍ରସବ ତାରିଖ ହିସାବ' } },
      { route: '/resources', label: { en: 'Guides for women', or: 'ମହିଳାଙ୍କ ପାଇଁ ମାର୍ଗଦର୍ଶିକା' } },
    ],
  },

  'maternity-care': {
    id: 'maternity-care',
    eyebrow: { en: 'Maternity care', or: 'ମାତୃତ୍ୱ ଯତ୍ନ' },
    title: { en: 'Before, during and after pregnancy', or: 'ଗର୍ଭାବସ୍ଥା ପୂର୍ବରୁ, ସମୟରେ ଓ ପରେ' },
    intro: {
      en: 'Pregnancy is a journey of many small steps. Regular check-ups, good information and a doctor you trust help you feel prepared for each one.',
      or: 'ଗର୍ଭାବସ୍ଥା ଅନେକ ଛୋଟ ପଦକ୍ଷେପର ଏକ ଯାତ୍ରା। ନିୟମିତ ଯାଞ୍ଚ, ଭଲ ସୂଚନା ଓ ବିଶ୍ୱସ୍ତ ଡାକ୍ତର ଆପଣଙ୍କୁ ପ୍ରତିଟି ପଦକ୍ଷେପ ପାଇଁ ପ୍ରସ୍ତୁତ କରନ୍ତି।',
    },
    icon: 'calendar-heart',
    tone: 'blush',
    doctorSlug: 'sanghamitra-satpathy',
    faqTopic: 'womens-health',
    approval: DRAFT,
    sections: [
      {
        heading: { en: 'Planning a pregnancy', or: 'ଗର୍ଭଧାରଣ ଯୋଜନା' },
        paragraphs: [
          {
            en: 'A preconception visit is a good time to review your health, any ongoing conditions and the medicines you take. Your doctor may also advise supplements, such as folic acid, before and during early pregnancy.',
            or: 'ଗର୍ଭଧାରଣ ପୂର୍ବ ପରାମର୍ଶ ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ, ଚାଲୁଥିବା ରୋଗ ଓ ଔଷଧ ସମୀକ୍ଷା ପାଇଁ ଭଲ ସମୟ। ଡାକ୍ତର ଗର୍ଭଧାରଣ ପୂର୍ବରୁ ଓ ପ୍ରାରମ୍ଭିକ ଗର୍ଭାବସ୍ଥାରେ ଫୋଲିକ୍ ଏସିଡ୍ ଭଳି ସପ୍ଲିମେଣ୍ଟ ପରାମର୍ଶ ଦେଇପାରନ୍ତି।',
          },
        ],
      },
      {
        heading: { en: 'During pregnancy', or: 'ଗର୍ଭାବସ୍ଥା ସମୟରେ' },
        paragraphs: [
          {
            en: 'Antenatal check-ups follow your health and your baby’s growth. Your doctor will advise which blood tests and scans you need, and when.',
            or: 'ପ୍ରସବପୂର୍ବ ଯାଞ୍ଚ ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଓ ଶିଶୁର ବୃଦ୍ଧି ଉପରେ ନଜର ରଖେ। କେଉଁ ରକ୍ତ ପରୀକ୍ଷା ଓ ସ୍କାନ୍ କେବେ ଦରକାର, ଡାକ୍ତର ପରାମର୍ଶ ଦେବେ।',
          },
        ],
        bullets: [
          { en: 'Keep all your reports together in one file', or: 'ସମସ୍ତ ରିପୋର୍ଟ ଗୋଟିଏ ଫାଇଲରେ ରଖନ୍ତୁ' },
          { en: 'Eat a balanced diet and stay well hydrated', or: 'ସନ୍ତୁଳିତ ଖାଦ୍ୟ ଖାଆନ୍ତୁ ଓ ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଅନ୍ତୁ' },
          { en: 'Take only the medicines your doctor advises', or: 'କେବଳ ଡାକ୍ତର ପରାମର୍ଶ ଦେଇଥିବା ଔଷଧ ନିଅନ୍ତୁ' },
        ],
        callout: {
          en: 'Seek medical care immediately for bleeding, severe headache or blurred vision, sudden swelling of the face or hands, leaking fluid, severe abdominal pain, or if your baby is moving less than usual.',
          or: 'ରକ୍ତସ୍ରାବ, ତୀବ୍ର ମୁଣ୍ଡବିନ୍ଧା କିମ୍ବା ଝାପ୍ସା ଦେଖାଯିବା, ମୁହଁ କିମ୍ବା ହାତ ହଠାତ୍ ଫୁଲିବା, ପାଣି ଭଳି ତରଳ ବାହାରିବା, ପେଟରେ ତୀବ୍ର ଯନ୍ତ୍ରଣା, କିମ୍ବା ଶିଶୁର ଗତି ସାଧାରଣଠାରୁ କମ୍ ହେଲେ ତୁରନ୍ତ ଚିକିତ୍ସା ନିଅନ୍ତୁ।',
        },
      },
      {
        heading: { en: 'After your baby arrives', or: 'ଶିଶୁ ଜନ୍ମ ପରେ' },
        paragraphs: [
          {
            en: 'The weeks after birth are about recovery, feeding and adjusting to life with a newborn. Postnatal check-ups cover your physical recovery, breastfeeding, emotional wellbeing and future family planning.',
            or: 'ଜନ୍ମ ପରର ସପ୍ତାହଗୁଡ଼ିକ ସୁସ୍ଥ ହେବା, ସ୍ତନ୍ୟପାନ ଓ ନବଜାତ ଶିଶୁ ସହ ଜୀବନ ସହ ଖାପ ଖୁଆଇବାର ସମୟ। ପ୍ରସବ ପରବର୍ତ୍ତୀ ଯାଞ୍ଚରେ ଶାରୀରିକ ସୁସ୍ଥତା, ସ୍ତନ୍ୟପାନ, ମାନସିକ ସୁସ୍ଥତା ଓ ଭବିଷ୍ୟତ ପରିବାର ଯୋଜନା ଆଲୋଚନା ହୁଏ।',
          },
        ],
      },
      {
        heading: { en: 'Where your baby will be delivered', or: 'ଶିଶୁର ପ୍ରସବ କେଉଁଠି ହେବ' },
        callout: {
          en: 'Please discuss with your doctor where your delivery is planned. This website does not describe delivery rooms, operating theatres or neonatal intensive care facilities at Mother & Child Care.',
          or: 'ଆପଣଙ୍କ ପ୍ରସବ କେଉଁଠି ଯୋଜନା କରାଯାଇଛି, ଦୟାକରି ଡାକ୍ତରଙ୍କ ସହ ଆଲୋଚନା କରନ୍ତୁ। ଏହି ୱେବସାଇଟ Mother & Child Care ରେ ପ୍ରସବ କକ୍ଷ, ଅପରେସନ୍ ଥିଏଟର କିମ୍ବା ନବଜାତ ଶିଶୁ ସଘନ ଚିକିତ୍ସା ସୁବିଧା ବିଷୟରେ ବର୍ଣ୍ଣନା କରେ ନାହିଁ।',
        },
      },
    ],
    related: [
      { route: '/pregnancy-journey', label: { en: 'Pregnancy journey & due-date calculator', or: 'ଗର୍ଭାବସ୍ଥାର ଯାତ୍ରା ଓ ପ୍ରସବ ତାରିଖ ହିସାବ' } },
      { route: '/newborn-care', label: { en: 'Newborn care', or: 'ନବଜାତ ଶିଶୁ ଯତ୍ନ' } },
      { route: '/womens-health', label: { en: 'Women’s health', or: 'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ' } },
    ],
  },

  'child-health': {
    id: 'child-health',
    eyebrow: { en: 'Child health', or: 'ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ' },
    title: { en: 'Helping children grow healthy and happy', or: 'ପିଲାମାନଙ୍କୁ ସୁସ୍ଥ ଓ ଖୁସିରେ ବଢ଼ିବାରେ ସହାୟତା' },
    intro: {
      en: 'From everyday coughs to questions about food and development, paediatric care supports your child — and you — at every stage of growing up.',
      or: 'ସାଧାରଣ କାଶଠାରୁ ଖାଦ୍ୟ ଓ ବିକାଶ ସମ୍ବନ୍ଧୀୟ ପ୍ରଶ୍ନ ପର୍ଯ୍ୟନ୍ତ, ଶିଶୁ ଚିକିତ୍ସା ବଢ଼ିବାର ପ୍ରତିଟି ପର୍ଯ୍ୟାୟରେ ଆପଣଙ୍କ ପିଲା ଓ ଆପଣଙ୍କ ସହାୟକ।',
    },
    icon: 'heart-pulse',
    tone: 'sage',
    doctorSlug: 'biswajit-mishra',
    faqTopic: 'child-health',
    approval: DRAFT,
    sections: [
      {
        heading: { en: 'Wellness visits', or: 'ସୁସ୍ଥତା ଯାଞ୍ଚ' },
        paragraphs: [
          {
            en: 'Regular check-ups, even when your child is well, help follow growth, development and vaccinations — and give you time to ask questions.',
            or: 'ପିଲା ସୁସ୍ଥ ଥିଲେ ମଧ୍ୟ ନିୟମିତ ଯାଞ୍ଚ ବୃଦ୍ଧି, ବିକାଶ ଓ ଟୀକାକରଣ ଉପରେ ନଜର ରଖିବାରେ ସାହାଯ୍ୟ କରେ — ଏବଂ ଆପଣଙ୍କୁ ପ୍ରଶ୍ନ ପଚାରିବାର ସମୟ ଦିଏ।',
          },
        ],
      },
      {
        heading: { en: 'Common concerns', or: 'ସାଧାରଣ ଚିନ୍ତା' },
        bullets: [
          { en: 'Fever, cough and cold', or: 'ଜ୍ୱର, କାଶ ଓ ଥଣ୍ଡା' },
          { en: 'Tummy upsets, vomiting and loose motions', or: 'ପେଟ ଖରାପ, ବାନ୍ତି ଓ ତରଳ ଝାଡ଼ା' },
          { en: 'Skin rashes and allergies', or: 'ଚର୍ମରେ ଦାଗ ଓ ଆଲର୍ଜି' },
          { en: 'Feeding difficulties and fussy eating', or: 'ଖାଇବାରେ ଅସୁବିଧା ଓ ବଛା ଖାଇବା' },
          { en: 'Sleep, behaviour and school-age concerns', or: 'ଶୋଇବା, ବ୍ୟବହାର ଓ ସ୍କୁଲ ବୟସର ଚିନ୍ତା' },
        ],
      },
      {
        heading: { en: 'Nutrition', or: 'ପୋଷଣ' },
        paragraphs: [
          {
            en: 'Breast milk is the ideal first food. Around six months, babies usually begin soft, home-made foods alongside breastfeeding. As children grow, balanced family meals and fewer sugary drinks and snacks build healthy habits.',
            or: 'ମାଆ କ୍ଷୀର ହେଉଛି ଆଦର୍ଶ ପ୍ରଥମ ଖାଦ୍ୟ। ପ୍ରାୟ ଛଅ ମାସରେ ଶିଶୁମାନେ ସ୍ତନ୍ୟପାନ ସହ ନରମ, ଘରେ ତିଆରି ଖାଦ୍ୟ ଆରମ୍ଭ କରନ୍ତି। ବଢ଼ିବା ସହ ସନ୍ତୁଳିତ ପାରିବାରିକ ଖାଦ୍ୟ ଓ କମ୍ ମିଠା ପାନୀୟ ଓ ଜଳଖିଆ ସୁସ୍ଥ ଅଭ୍ୟାସ ଗଢ଼େ।',
          },
        ],
      },
      {
        heading: { en: 'When to seek urgent care', or: 'କେବେ ତୁରନ୍ତ ଚିକିତ୍ସା ନେବେ' },
        callout: {
          en: 'Go to the nearest emergency department immediately if your child has difficulty breathing, is unusually drowsy or hard to wake, has a fit, shows signs of dehydration (very little urine, very dry mouth), or if a baby under three months has a fever.',
          or: 'ପିଲାର ଶ୍ୱାସ ନେବାରେ ଅସୁବିଧା, ଅସ୍ୱାଭାବିକ ନିଦ୍ରାଳୁତା କିମ୍ବା ଉଠାଇବା କଷ୍ଟ, ଅଙ୍ଗଘାତ (ଫିଟ୍), ଶରୀରରେ ପାଣି ଅଭାବର ଲକ୍ଷଣ (ବହୁତ କମ୍ ପରିସ୍ରା, ପାଟି ଶୁଖିଯିବା), କିମ୍ବା ତିନି ମାସରୁ କମ୍ ବୟସର ଶିଶୁର ଜ୍ୱର ହେଲେ ତୁରନ୍ତ ନିକଟତମ ଜରୁରୀକାଳୀନ ବିଭାଗକୁ ଯାଆନ୍ତୁ।',
        },
      },
    ],
    related: [
      { route: '/newborn-care', label: { en: 'Newborn care', or: 'ନବଜାତ ଶିଶୁ ଯତ୍ନ' } },
      { route: '/vaccination', label: { en: 'Vaccination', or: 'ଟୀକାକରଣ' } },
      { route: '/growth-development', label: { en: 'Growth & development', or: 'ବୃଦ୍ଧି ଓ ବିକାଶ' } },
    ],
  },

  'newborn-care': {
    id: 'newborn-care',
    eyebrow: { en: 'Newborn care', or: 'ନବଜାତ ଶିଶୁ ଯତ୍ନ' },
    title: { en: 'The first weeks together', or: 'ଏକାଠି ପ୍ରଥମ କିଛି ସପ୍ତାହ' },
    intro: {
      en: 'The first weeks with a newborn are full of new questions. Here is gentle guidance on feeding, check-ups, safe sleep and knowing when to seek help.',
      or: 'ନବଜାତ ଶିଶୁ ସହ ପ୍ରଥମ ସପ୍ତାହଗୁଡ଼ିକ ନୂଆ ପ୍ରଶ୍ନରେ ଭରା। ଏଠାରେ ସ୍ତନ୍ୟପାନ, ଯାଞ୍ଚ, ସୁରକ୍ଷିତ ଶୟନ ଓ କେବେ ସାହାଯ୍ୟ ନେବେ ସେ ବିଷୟରେ ସରଳ ମାର୍ଗଦର୍ଶନ।',
    },
    icon: 'balloon-heart',
    tone: 'sage',
    doctorSlug: 'biswajit-mishra',
    faqTopic: 'child-health',
    approval: DRAFT,
    sections: [
      {
        heading: { en: 'Feeding support', or: 'ସ୍ତନ୍ୟପାନ ସହାୟତା' },
        paragraphs: [
          {
            en: 'Breastfeeding is best started soon after birth. Newborns usually feed often — 8 to 12 times a day — whenever they show signs of hunger. Ask for help early if feeding is painful or your baby is not latching well.',
            or: 'ଜନ୍ମ ପରେ ଶୀଘ୍ର ସ୍ତନ୍ୟପାନ ଆରମ୍ଭ କରିବା ସର୍ବୋତ୍ତମ। ନବଜାତ ଶିଶୁ ସାଧାରଣତଃ ଭୋକର ସଙ୍କେତ ଦେଖାଇଲେ ଦିନକୁ ୮ରୁ ୧୨ ଥର ପିଅନ୍ତି। ସ୍ତନ୍ୟପାନ ଯନ୍ତ୍ରଣାଦାୟକ ହେଲେ କିମ୍ବା ଶିଶୁ ଠିକ୍ ଭାବେ ଧରୁ ନଥିଲେ ଶୀଘ୍ର ସାହାଯ୍ୟ ନିଅନ୍ତୁ।',
          },
        ],
      },
      {
        heading: { en: 'Newborn check-ups', or: 'ନବଜାତ ଶିଶୁ ଯାଞ୍ଚ' },
        paragraphs: [
          {
            en: 'Early check-ups look at feeding, weight, skin colour (including jaundice), the umbilical cord and general wellbeing. Your paediatrician will tell you when to come back.',
            or: 'ପ୍ରାରମ୍ଭିକ ଯାଞ୍ଚରେ ସ୍ତନ୍ୟପାନ, ଓଜନ, ଚର୍ମର ରଙ୍ଗ (କାମଳ ସହିତ), ନାଭି ଓ ସାଧାରଣ ସୁସ୍ଥତା ଦେଖାଯାଏ। କେବେ ପୁଣି ଆସିବେ, ଆପଣଙ୍କ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ କହିବେ।',
          },
        ],
      },
      {
        heading: { en: 'Safe sleep', or: 'ସୁରକ୍ଷିତ ଶୟନ' },
        bullets: [
          { en: 'Always place your baby on their back to sleep', or: 'ଶିଶୁକୁ ସର୍ବଦା ପିଠି ଉପରେ ଶୁଆନ୍ତୁ' },
          { en: 'Use a firm, flat surface with no pillows or soft toys', or: 'ତକିଆ କିମ୍ବା ନରମ ଖେଳଣା ବିନା ଶକ୍ତ, ସମତଳ ସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ' },
          { en: 'Keep your baby’s sleep space close to yours, and smoke-free', or: 'ଶିଶୁର ଶୋଇବା ସ୍ଥାନ ଆପଣଙ୍କ ପାଖରେ ଓ ଧୂଆଁମୁକ୍ତ ରଖନ୍ତୁ' },
          { en: 'Avoid overheating with too many layers', or: 'ଅତ୍ୟଧିକ ଲୁଗା ପିନ୍ଧାଇ ଶିଶୁକୁ ବେଶି ଗରମ କରନ୍ତୁ ନାହିଁ' },
        ],
      },
      {
        heading: { en: 'When to seek help immediately', or: 'କେବେ ତୁରନ୍ତ ସାହାଯ୍ୟ ନେବେ' },
        bullets: [
          { en: 'Poor feeding or refusing feeds', or: 'କମ୍ ପିଇବା କିମ୍ବା ପିଇବାକୁ ମନା କରିବା' },
          { en: 'Fever, or feeling unusually cold to the touch', or: 'ଜ୍ୱର, କିମ୍ବା ଛୁଇଁଲେ ଅସ୍ୱାଭାବିକ ଥଣ୍ଡା ଲାଗିବା' },
          { en: 'Fast or difficult breathing', or: 'ଦ୍ରୁତ କିମ୍ବା କଷ୍ଟକର ଶ୍ୱାସ' },
          { en: 'Yellow skin that spreads to the palms or soles', or: 'ହଳଦିଆ ଚର୍ମ ପାପୁଲି କିମ୍ବା ତଳିପା ପର୍ଯ୍ୟନ୍ତ ବ୍ୟାପିବା' },
          { en: 'Unusual drowsiness, or a fit', or: 'ଅସ୍ୱାଭାବିକ ନିଦ୍ରାଳୁତା, କିମ୍ବା ଅଙ୍ଗଘାତ (ଫିଟ୍)' },
          { en: 'Redness or discharge around the umbilical cord', or: 'ନାଭି ଚାରିପାଖରେ ଲାଲ ପଡ଼ିବା କିମ୍ବା ସ୍ରାବ' },
        ],
        callout: {
          en: 'If you notice any of these signs, take your baby to the nearest emergency department without delay.',
          or: 'ଏହି ମଧ୍ୟରୁ କୌଣସି ଲକ୍ଷଣ ଦେଖିଲେ, ବିଳମ୍ବ ନକରି ଶିଶୁକୁ ନିକଟତମ ଜରୁରୀକାଳୀନ ବିଭାଗକୁ ନିଅନ୍ତୁ।',
        },
      },
    ],
    related: [
      { route: '/vaccination', label: { en: 'Vaccination', or: 'ଟୀକାକରଣ' } },
      { route: '/child-health', label: { en: 'Child health', or: 'ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ' } },
      { route: '/maternity-care', label: { en: 'Postnatal care for mothers', or: 'ମାଆଙ୍କ ପାଇଁ ପ୍ରସବ ପରବର୍ତ୍ତୀ ଯତ୍ନ' } },
    ],
  },

  vaccination: {
    id: 'vaccination',
    eyebrow: { en: 'Vaccination', or: 'ଟୀକାକରଣ' },
    title: { en: 'Protecting your child, one visit at a time', or: 'ପ୍ରତି ପରିଦର୍ଶନରେ ଆପଣଙ୍କ ପିଲାର ସୁରକ୍ଷା' },
    intro: {
      en: 'Vaccines help protect children from serious illnesses. Learn what to expect at each stage and how to prepare — your paediatrician will advise which vaccines are due.',
      or: 'ଟୀକା ପିଲାମାନଙ୍କୁ ଗୁରୁତର ରୋଗରୁ ସୁରକ୍ଷା ଦିଏ। ପ୍ରତି ପର୍ଯ୍ୟାୟରେ କ’ଣ ଆଶା କରିବେ ଓ କିପରି ପ୍ରସ୍ତୁତ ହେବେ ଜାଣନ୍ତୁ — କେଉଁ ଟୀକା ବାକି ଅଛି, ଆପଣଙ୍କ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ କହିବେ।',
    },
    icon: 'shield-plus',
    tone: 'sage',
    doctorSlug: 'biswajit-mishra',
    faqTopic: 'child-health',
    approval: DRAFT,
    sections: [
      {
        heading: { en: 'Preparing for a vaccination visit', or: 'ଟୀକାକରଣ ପରିଦର୍ଶନ ପାଇଁ ପ୍ରସ୍ତୁତି' },
        bullets: [
          { en: 'Bring your child’s vaccination card to every visit', or: 'ପ୍ରତି ପରିଦର୍ଶନରେ ପିଲାର ଟୀକାକରଣ କାର୍ଡ ଆଣନ୍ତୁ' },
          { en: 'Tell the doctor if your child is unwell or has had a reaction before', or: 'ପିଲା ଅସୁସ୍ଥ ଥିଲେ କିମ୍ବା ପୂର୍ବରୁ ପ୍ରତିକ୍ରିୟା ହୋଇଥିଲେ ଡାକ୍ତରଙ୍କୁ କୁହନ୍ତୁ' },
          { en: 'Hold, feed or comfort your child during and after the injection', or: 'ଇଞ୍ଜେକସନ ସମୟରେ ଓ ପରେ ପିଲାକୁ କୋଳରେ ଧରନ୍ତୁ, ଖୁଆନ୍ତୁ କିମ୍ବା ସାନ୍ତ୍ୱନା ଦିଅନ୍ତୁ' },
        ],
      },
      {
        heading: { en: 'After a vaccination', or: 'ଟୀକା ପରେ' },
        paragraphs: [
          {
            en: 'Mild fever, fussiness or soreness where the injection was given are common and usually settle within a day or two. Ask your doctor which medicine, if any, is suitable.',
            or: 'ହାଲୁକା ଜ୍ୱର, ଚିଡ଼ଚିଡ଼ା ହେବା କିମ୍ବା ଇଞ୍ଜେକସନ ସ୍ଥାନରେ ବିନ୍ଧା ସାଧାରଣ ଏବଂ ସାଧାରଣତଃ ଏକ କିମ୍ବା ଦୁଇ ଦିନରେ ଭଲ ହୋଇଯାଏ। କୌଣସି ଔଷଧ ଉପଯୁକ୍ତ କି ନାହିଁ ଡାକ୍ତରଙ୍କୁ ପଚାରନ୍ତୁ।',
          },
        ],
        callout: {
          en: 'Seek medical care immediately for difficulty breathing, swelling of the face, a high fever, or crying that will not settle.',
          or: 'ଶ୍ୱାସ ନେବାରେ ଅସୁବିଧା, ମୁହଁ ଫୁଲିବା, ଅଧିକ ଜ୍ୱର, କିମ୍ବା ଚୁପ୍ ନହେଉଥିବା କାନ୍ଦ ହେଲେ ତୁରନ୍ତ ଚିକିତ୍ସା ନିଅନ୍ତୁ।',
        },
      },
    ],
    related: [
      { route: '/newborn-care', label: { en: 'Newborn care', or: 'ନବଜାତ ଶିଶୁ ଯତ୍ନ' } },
      { route: '/growth-development', label: { en: 'Growth & development', or: 'ବୃଦ୍ଧି ଓ ବିକାଶ' } },
      { route: '/child-health', label: { en: 'Child health', or: 'ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ' } },
    ],
  },

  'pregnancy-journey': {
    id: 'pregnancy-journey',
    eyebrow: { en: 'Pregnancy journey', or: 'ଗର୍ଭାବସ୍ଥାର ଯାତ୍ରା' },
    title: { en: 'Forty weeks, one step at a time', or: 'ଚାଳିଶ ସପ୍ତାହ, ଗୋଟିଏ ଗୋଟିଏ ପଦକ୍ଷେପ' },
    intro: {
      en: 'Every pregnancy is unique. This overview explains the three trimesters and helps you estimate your due date — your doctor will confirm the details with you.',
      or: 'ପ୍ରତିଟି ଗର୍ଭାବସ୍ଥା ଅନନ୍ୟ। ଏଠାରେ ତିନୋଟି ତ୍ରୈମାସିକର ବର୍ଣ୍ଣନା ଓ ପ୍ରସବ ତାରିଖ ଆକଳନ କରିବାର ଉପାୟ ଅଛି — ଡାକ୍ତର ଆପଣଙ୍କ ସହ ବିବରଣୀ ନିଶ୍ଚିତ କରିବେ।',
    },
    icon: 'calendar3',
    tone: 'blush',
    doctorSlug: 'sanghamitra-satpathy',
    faqTopic: 'womens-health',
    approval: DRAFT,
    sections: [],
    related: [
      { route: '/maternity-care', label: { en: 'Maternity care', or: 'ମାତୃତ୍ୱ ଯତ୍ନ' } },
      { route: '/newborn-care', label: { en: 'Preparing for your newborn', or: 'ନବଜାତ ଶିଶୁ ପାଇଁ ପ୍ରସ୍ତୁତି' } },
      { route: '/resources', label: { en: 'Pregnancy guides', or: 'ଗର୍ଭାବସ୍ଥା ମାର୍ଗଦର୍ଶିକା' } },
    ],
  },

  'growth-development': {
    id: 'growth-development',
    eyebrow: { en: 'Growth & development', or: 'ବୃଦ୍ଧି ଓ ବିକାଶ' },
    title: { en: 'Celebrating every milestone', or: 'ପ୍ରତିଟି ମାଇଲଖୁଣ୍ଟର ଉତ୍ସବ' },
    intro: {
      en: 'From the first smile to the first steps, children learn new skills at their own pace. Here are common milestones to look out for and discuss with your paediatrician.',
      or: 'ପ୍ରଥମ ହସରୁ ପ୍ରଥମ ପାଦ ପର୍ଯ୍ୟନ୍ତ, ପିଲାମାନେ ନିଜ ଗତିରେ ନୂଆ କୌଶଳ ଶିଖନ୍ତି। ଏଠାରେ ଧ୍ୟାନ ଦେବା ଓ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞଙ୍କ ସହ ଆଲୋଚନା କରିବାକୁ ସାଧାରଣ ମାଇଲଖୁଣ୍ଟ ଅଛି।',
    },
    icon: 'graph-up-arrow',
    tone: 'sage',
    doctorSlug: 'biswajit-mishra',
    faqTopic: 'child-health',
    approval: DRAFT,
    sections: [],
    related: [
      { route: '/vaccination', label: { en: 'Vaccination', or: 'ଟୀକାକରଣ' } },
      { route: '/child-health', label: { en: 'Child health', or: 'ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ' } },
      { route: '/resources', label: { en: 'Guides for parents', or: 'ବାପାମାଆଙ୍କ ପାଇଁ ମାର୍ଗଦର୍ଶିକା' } },
    ],
  },
};
