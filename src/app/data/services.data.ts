import { ServiceCategory } from '../core/models/content.models';

const BRIEF = { status: 'approved', source: 'Project brief — homepage service categories' } as const;

/** The six areas of care on the homepage. Each links to its educational page. */
export const SERVICES: ServiceCategory[] = [
  {
    id: 'maternity',
    title: { en: 'Pregnancy & Maternity', or: 'ଗର୍ଭାବସ୍ଥା ଓ ମାତୃତ୍ୱ' },
    description: {
      en: 'Preconception, antenatal and postnatal guidance through every trimester.',
      or: 'ଗର୍ଭଧାରଣ ପୂର୍ବ, ପ୍ରସବପୂର୍ବ ଓ ପ୍ରସବ ପରବର୍ତ୍ତୀ ମାର୍ଗଦର୍ଶନ, ପ୍ରତିଟି ତ୍ରୈମାସିକରେ।',
    },
    icon: 'calendar-heart',
    route: '/maternity-care',
    tone: 'blush',
    approval: BRIEF,
  },
  {
    id: 'gynaecology',
    title: { en: 'Gynaecology', or: 'ସ୍ତ୍ରୀରୋଗ' },
    description: {
      en: 'Menstrual health, PCOS/PCOD, fertility questions and menopause.',
      or: 'ଋତୁସ୍ରାବ ସ୍ୱାସ୍ଥ୍ୟ, PCOS/PCOD, ଗର୍ଭଧାରଣ ସମ୍ବନ୍ଧୀୟ ପ୍ରଶ୍ନ ଓ ରଜୋନିବୃତ୍ତି।',
    },
    icon: 'flower1',
    route: '/womens-health',
    tone: 'ivory',
    approval: BRIEF,
  },
  {
    id: 'newborn',
    title: { en: 'Newborn Care', or: 'ନବଜାତ ଶିଶୁ ଯତ୍ନ' },
    description: {
      en: 'Feeding support, newborn check-ups and safe sleep for the first weeks.',
      or: 'ପ୍ରଥମ କିଛି ସପ୍ତାହ ପାଇଁ ସ୍ତନ୍ୟପାନ ସହାୟତା, ନବଜାତ ଶିଶୁ ଯାଞ୍ଚ ଓ ସୁରକ୍ଷିତ ଶୟନ।',
    },
    icon: 'balloon-heart',
    route: '/newborn-care',
    tone: 'sage',
    approval: BRIEF,
  },
  {
    id: 'paediatric',
    title: { en: 'Paediatric Care', or: 'ଶିଶୁ ଚିକିତ୍ସା' },
    description: {
      en: 'Everyday illnesses, nutrition and wellness for growing children.',
      or: 'ବଢ଼ୁଥିବା ପିଲାଙ୍କ ପାଇଁ ସାଧାରଣ ରୋଗ, ପୋଷଣ ଓ ସୁସ୍ଥତା।',
    },
    icon: 'heart-pulse',
    route: '/child-health',
    tone: 'blush',
    approval: BRIEF,
  },
  {
    id: 'vaccination',
    title: { en: 'Vaccination', or: 'ଟୀକାକରଣ' },
    description: {
      en: 'Why vaccines matter and how to prepare your child for each visit.',
      or: 'ଟୀକା କାହିଁକି ଜରୁରୀ ଏବଂ ପ୍ରତି ପରିଦର୍ଶନ ପାଇଁ ପିଲାକୁ କିପରି ପ୍ରସ୍ତୁତ କରିବେ।',
    },
    icon: 'shield-plus',
    route: '/vaccination',
    tone: 'ivory',
    approval: BRIEF,
  },
  {
    id: 'growth',
    title: { en: 'Growth & Development', or: 'ବୃଦ୍ଧି ଓ ବିକାଶ' },
    description: {
      en: 'Milestones from the first smile to first steps and beyond.',
      or: 'ପ୍ରଥମ ହସରୁ ପ୍ରଥମ ପାଦ ଓ ତା’ପରେ — ବିକାଶର ମାଇଲଖୁଣ୍ଟ।',
    },
    icon: 'graph-up-arrow',
    route: '/growth-development',
    tone: 'sage',
    approval: BRIEF,
  },
];
