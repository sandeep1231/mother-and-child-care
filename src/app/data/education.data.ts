import { Approval, Milestone, Trimester, VaccinationStage } from '../core/models/content.models';

export const EDUCATION_APPROVAL: Approval = {
  status: 'draft',
  source: 'General educational guidance drafted for the website',
  note: 'Requires paediatric / obstetric review. No vaccine schedule is published until doctor-approved.',
};

/**
 * Age-group education only. Vaccine names and timings are intentionally NOT listed:
 * the schedule must come from the paediatrician (brief: no unverified schedule).
 */
export const VACCINATION_STAGES: VaccinationStage[] = [
  {
    id: 'birth',
    label: { en: 'At birth', or: 'ଜନ୍ମ ସମୟରେ' },
    points: [
      {
        en: 'Some vaccines are usually given soon after birth, before you take your baby home.',
        or: 'କିଛି ଟୀକା ସାଧାରଣତଃ ଜନ୍ମ ପରେ ଶୀଘ୍ର, ଶିଶୁକୁ ଘରକୁ ନେବା ପୂର୍ବରୁ ଦିଆଯାଏ।',
      },
      {
        en: 'Keep the vaccination card safe — it is your child’s record for years to come.',
        or: 'ଟୀକାକରଣ କାର୍ଡକୁ ସୁରକ୍ଷିତ ରଖନ୍ତୁ — ଏହା ଆଗାମୀ ବର୍ଷ ପାଇଁ ପିଲାର ରେକର୍ଡ।',
      },
    ],
  },
  {
    id: 'infancy',
    label: { en: 'First months', or: 'ପ୍ରଥମ କିଛି ମାସ' },
    points: [
      {
        en: 'Several visits in the first months build your baby’s protection step by step.',
        or: 'ପ୍ରଥମ କିଛି ମାସରେ ଅନେକ ପରିଦର୍ଶନ ଧୀରେ ଧୀରେ ଶିଶୁର ସୁରକ୍ଷା ଗଢ଼େ।',
      },
      {
        en: 'Each visit is also a chance to check feeding, weight and development.',
        or: 'ପ୍ରତି ପରିଦର୍ଶନରେ ସ୍ତନ୍ୟପାନ, ଓଜନ ଓ ବିକାଶ ମଧ୍ୟ ଯାଞ୍ଚ କରାଯାଇପାରେ।',
      },
    ],
  },
  {
    id: 'first-year',
    label: { en: '9–12 months', or: '୯–୧୨ ମାସ' },
    points: [
      {
        en: 'Around the first birthday, further vaccines are usually due. Your paediatrician will confirm which ones.',
        or: 'ପ୍ରଥମ ଜନ୍ମଦିନ ଆଖପାଖରେ ସାଧାରଣତଃ ଆଉ କିଛି ଟୀକା ଦିଆଯାଏ। କେଉଁଗୁଡ଼ିକ, ଆପଣଙ୍କ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ନିଶ୍ଚିତ କରିବେ।',
      },
    ],
  },
  {
    id: 'toddler',
    label: { en: '15–24 months', or: '୧୫–୨୪ ମାସ' },
    points: [
      {
        en: 'Booster doses help keep protection strong as your toddler grows.',
        or: 'ବୁଷ୍ଟର ଡୋଜ୍ ପିଲା ବଢ଼ିବା ସହ ସୁରକ୍ଷାକୁ ଦୃଢ଼ ରଖେ।',
      },
      {
        en: 'If a dose was missed, talk to your doctor about catching up — it is rarely too late.',
        or: 'କୌଣସି ଡୋଜ୍ ଛାଡ଼ିଯାଇଥିଲେ, ପୂରଣ କରିବା ବିଷୟରେ ଡାକ୍ତରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ — ବହୁତ କମ୍ କ୍ଷେତ୍ରରେ ଡେରି ହୋଇଥାଏ।',
      },
    ],
  },
  {
    id: 'school',
    label: { en: 'School age', or: 'ସ୍କୁଲ ବୟସ' },
    points: [
      {
        en: 'Some boosters are given before or during the early school years.',
        or: 'କିଛି ବୁଷ୍ଟର ସ୍କୁଲର ପ୍ରାରମ୍ଭିକ ବର୍ଷ ପୂର୍ବରୁ କିମ୍ବା ସମୟରେ ଦିଆଯାଏ।',
      },
    ],
  },
  {
    id: 'adolescence',
    label: { en: 'Adolescence', or: 'କିଶୋରାବସ୍ଥା' },
    points: [
      {
        en: 'The teenage years bring their own recommended vaccines. A check-up is a good time to review your child’s card.',
        or: 'କିଶୋରାବସ୍ଥା ପାଇଁ ନିଜସ୍ୱ ପରାମର୍ଶିତ ଟୀକା ଅଛି। ପିଲାର କାର୍ଡ ସମୀକ୍ଷା ପାଇଁ ଯାଞ୍ଚ ଏକ ଭଲ ସମୟ।',
      },
    ],
  },
];

export const TRIMESTERS: Trimester[] = [
  {
    id: 'first',
    label: { en: 'First trimester', or: 'ପ୍ରଥମ ତ୍ରୈମାସିକ' },
    weeks: { en: 'Weeks 1–13', or: 'ସପ୍ତାହ ୧–୧୩' },
    points: [
      { en: 'Confirm the pregnancy and plan your first antenatal visit', or: 'ଗର୍ଭାବସ୍ଥା ନିଶ୍ଚିତ କରନ୍ତୁ ଓ ପ୍ରଥମ ପ୍ରସବପୂର୍ବ ପରିଦର୍ଶନ ଯୋଜନା କରନ୍ତୁ' },
      { en: 'Tiredness and nausea are common', or: 'କ୍ଲାନ୍ତି ଓ ବାନ୍ତି ଭାବ ସାଧାରଣ' },
      { en: 'Your doctor will advise early tests and a dating scan', or: 'ଡାକ୍ତର ପ୍ରାରମ୍ଭିକ ପରୀକ୍ଷା ଓ ସ୍କାନ୍ ପରାମର୍ଶ ଦେବେ' },
    ],
  },
  {
    id: 'second',
    label: { en: 'Second trimester', or: 'ଦ୍ୱିତୀୟ ତ୍ରୈମାସିକ' },
    weeks: { en: 'Weeks 14–27', or: 'ସପ୍ତାହ ୧୪–୨୭' },
    points: [
      { en: 'Many women feel more energetic', or: 'ଅନେକ ମହିଳା ଅଧିକ ଶକ୍ତି ଅନୁଭବ କରନ୍ତି' },
      { en: 'You may begin to feel your baby move', or: 'ଆପଣ ଶିଶୁର ଗତି ଅନୁଭବ କରିବା ଆରମ୍ଭ କରିପାରନ୍ତି' },
      { en: 'A detailed scan is usually planned in this period', or: 'ସାଧାରଣତଃ ଏହି ସମୟରେ ଏକ ବିସ୍ତୃତ ସ୍କାନ୍ ଯୋଜନା କରାଯାଏ' },
    ],
  },
  {
    id: 'third',
    label: { en: 'Third trimester', or: 'ତୃତୀୟ ତ୍ରୈମାସିକ' },
    weeks: { en: 'Weeks 28–40', or: 'ସପ୍ତାହ ୨୮–୪୦' },
    points: [
      { en: 'Check-ups become more frequent', or: 'ଯାଞ୍ଚ ଅଧିକ ବାରମ୍ବାର ହୁଏ' },
      { en: 'Notice your baby’s movements every day', or: 'ପ୍ରତିଦିନ ଶିଶୁର ଗତି ଉପରେ ଧ୍ୟାନ ଦିଅନ୍ତୁ' },
      { en: 'Discuss your delivery plan and location with your doctor', or: 'ପ୍ରସବ ଯୋଜନା ଓ ସ୍ଥାନ ବିଷୟରେ ଡାକ୍ତରଙ୍କ ସହ ଆଲୋଚନା କରନ୍ତୁ' },
    ],
  },
];

export const MILESTONES: Milestone[] = [
  {
    age: { en: '2 months', or: '୨ ମାସ' },
    items: [
      { en: 'Smiles when you talk or smile', or: 'ଆପଣ କଥା ହେଲେ କିମ୍ବା ହସିଲେ ହସେ' },
      { en: 'Looks at faces', or: 'ମୁହଁକୁ ଚାହେଁ' },
      { en: 'Holds head up briefly when on tummy', or: 'ପେଟ ଉପରେ ଶୋଇଲେ କିଛି ସମୟ ମୁଣ୍ଡ ଟେକେ' },
    ],
  },
  {
    age: { en: '4 months', or: '୪ ମାସ' },
    items: [
      { en: 'Holds head steady without support', or: 'ସହାୟତା ବିନା ମୁଣ୍ଡ ସ୍ଥିର ରଖେ' },
      { en: 'Makes cooing sounds', or: 'କୁ-କୁ ଶବ୍ଦ କରେ' },
      { en: 'Brings hands to mouth', or: 'ହାତ ପାଟିକୁ ନିଏ' },
    ],
  },
  {
    age: { en: '6 months', or: '୬ ମାସ' },
    items: [
      { en: 'Rolls over', or: 'ଗଡ଼େ' },
      { en: 'Laughs', or: 'ଖିଲିଖିଲି ହସେ' },
      { en: 'Reaches for toys', or: 'ଖେଳଣା ଆଡ଼କୁ ହାତ ବଢ଼ାଏ' },
    ],
  },
  {
    age: { en: '9 months', or: '୯ ମାସ' },
    items: [
      { en: 'Sits without support', or: 'ସହାୟତା ବିନା ବସେ' },
      { en: 'Responds to their name', or: 'ନିଜ ନାମ ଡାକିଲେ ସାଡ଼ା ଦିଏ' },
      { en: 'Makes sounds like “mama” or “baba”', or: '“ମାମା” କିମ୍ବା “ବାବା” ଭଳି ଶବ୍ଦ କରେ' },
    ],
  },
  {
    age: { en: '12 months', or: '୧୨ ମାସ' },
    items: [
      { en: 'Pulls up to stand', or: 'ଧରି ଠିଆ ହୁଏ' },
      { en: 'Waves bye-bye', or: 'ହାତ ହଲାଇ ବିଦାୟ ଜଣାଏ' },
      { en: 'Picks up small things with thumb and finger', or: 'ବୁଢ଼ା ଆଙ୍ଗୁଠି ଓ ଆଙ୍ଗୁଠିରେ ଛୋଟ ଜିନିଷ ଉଠାଏ' },
    ],
  },
  {
    age: { en: '18 months', or: '୧୮ ମାସ' },
    items: [
      { en: 'Walks without holding on', or: 'ନଧରି ଚାଲେ' },
      { en: 'Says a few words', or: 'କିଛି ଶବ୍ଦ କହେ' },
      { en: 'Points to show you something', or: 'କିଛି ଦେଖାଇବା ପାଇଁ ଆଙ୍ଗୁଠି ଦେଖାଏ' },
    ],
  },
  {
    age: { en: '2 years', or: '୨ ବର୍ଷ' },
    items: [
      { en: 'Puts two words together', or: 'ଦୁଇଟି ଶବ୍ଦ ଯୋଡ଼ି କହେ' },
      { en: 'Kicks a ball', or: 'ବଲ୍‌କୁ ଗୋଇଠା ମାରେ' },
      { en: 'Notices when others are hurt or upset', or: 'ଅନ୍ୟମାନେ ଦୁଃଖୀ ହେଲେ ଜାଣିପାରେ' },
    ],
  },
  {
    age: { en: '3 years', or: '୩ ବର୍ଷ' },
    items: [
      { en: 'Talks in short sentences', or: 'ଛୋଟ ବାକ୍ୟରେ କଥା ହୁଏ' },
      { en: 'Plays alongside other children', or: 'ଅନ୍ୟ ପିଲାଙ୍କ ସହ ଖେଳେ' },
      { en: 'Climbs and runs with confidence', or: 'ଆତ୍ମବିଶ୍ୱାସର ସହ ଚଢ଼େ ଓ ଦୌଡ଼େ' },
    ],
  },
];
