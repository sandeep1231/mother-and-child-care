import { DoctorProfile } from '../core/models/content.models';

const BRIEF = 'Project brief (Phase 1)';

/**
 * Doctor profiles. Names are working spellings from the brief.
 * Every qualification, registration, affiliation and service claim must be approved
 * by the doctor before publication; unconfirmed fields are hidden in production.
 */
export const DOCTORS: DoctorProfile[] = [
  {
    slug: 'sanghamitra-satpathy',
    name: 'Dr. Sanghamitra Satpathy',
    initials: 'SS',
    portrait: null,
    speciality: 'womens-health',
    schemaSpecialty: 'Obstetric',
    displayTitle: {
      value: { en: 'Obstetrician & Gynaecologist', or: 'ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞ' },
      approval: { status: 'approved', source: BRIEF },
    },
    summary: {
      value: {
        en: 'Specialist consultation for women across every stage of life — pregnancy, maternal wellness and gynaecological health.',
        or: 'ଜୀବନର ପ୍ରତିଟି ପର୍ଯ୍ୟାୟରେ ମହିଳାଙ୍କ ପାଇଁ ବିଶେଷଜ୍ଞ ପରାମର୍ଶ — ଗର୍ଭାବସ୍ଥା, ମାତୃ ସୁସ୍ଥତା ଓ ସ୍ତ୍ରୀରୋଗ ସ୍ୱାସ୍ଥ୍ୟ।',
      },
      approval: { status: 'draft', source: BRIEF, note: 'Final wording requires doctor approval.' },
    },
    biography: {
      value: [
        {
          en: 'Dr. Sanghamitra Satpathy provides specialist consultation for women across different stages of life, with a focus on pregnancy, maternal wellness and gynaecological health.',
          or: 'ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ ଜୀବନର ବିଭିନ୍ନ ପର୍ଯ୍ୟାୟରେ ମହିଳାଙ୍କ ପାଇଁ ବିଶେଷଜ୍ଞ ପରାମର୍ଶ ଦିଅନ୍ତି, ବିଶେଷକରି ଗର୍ଭାବସ୍ଥା, ମାତୃ ସୁସ୍ଥତା ଓ ସ୍ତ୍ରୀରୋଗ ସ୍ୱାସ୍ଥ୍ୟ ଉପରେ ଧ୍ୟାନ ଦେଇ।',
        },
        {
          en: 'She believes in unhurried consultations — listening carefully, explaining each option in clear language, and planning care together with every woman and her family.',
          or: 'ସେ ଧୀରସ୍ଥିର ପରାମର୍ଶରେ ବିଶ୍ୱାସ କରନ୍ତି — ଧ୍ୟାନର ସହ ଶୁଣିବା, ପ୍ରତିଟି ବିକଳ୍ପ ସରଳ ଭାଷାରେ ବୁଝାଇବା ଏବଂ ପ୍ରତିଟି ମହିଳା ଓ ତାଙ୍କ ପରିବାର ସହ ମିଶି ଯତ୍ନ ଯୋଜନା କରିବା।',
        },
      ],
      approval: { status: 'draft', source: BRIEF, note: 'Proposed bio — final wording and scope require doctor approval.' },
    },
    qualifications: {
      value: { en: 'MBBS, MD (Obstetrics & Gynaecology)', or: 'MBBS, MD (ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ)' },
      approval: { status: 'pending', source: 'Reported in earlier research', note: 'Confirm qualifications with certificates.' },
    },
    expertise: {
      value: [
        { en: 'Antenatal care', or: 'ପ୍ରସବପୂର୍ବ ଯତ୍ନ' },
        { en: 'High-risk pregnancy consultation', or: 'ଉଚ୍ଚ ଆଶଙ୍କାଯୁକ୍ତ ଗର୍ଭାବସ୍ଥା ପରାମର୍ଶ' },
        { en: 'Preconception counselling', or: 'ଗର୍ଭଧାରଣ ପୂର୍ବ ପରାମର୍ଶ' },
        { en: 'Infertility consultation', or: 'ବନ୍ଧ୍ୟତା ପରାମର୍ଶ' },
        { en: 'PCOS / PCOD', or: 'PCOS / PCOD' },
        { en: 'Menstrual disorders', or: 'ଋତୁସ୍ରାବ ସମସ୍ୟା' },
        { en: 'Menopause', or: 'ରଜୋନିବୃତ୍ତି' },
        { en: 'Postnatal care', or: 'ପ୍ରସବ ପରବର୍ତ୍ତୀ ଯତ୍ନ' },
      ],
      approval: {
        status: 'draft',
        source: BRIEF,
        note: 'Proposed services. Delivery, caesarean and surgery are deliberately omitted until scope and location are confirmed.',
      },
    },
    affiliations: [
      {
        label: { en: 'Consultant, Jagannath Hospital, Bhubaneswar', or: 'ପରାମର୍ଶଦାତା, ଜଗନ୍ନାଥ ହସ୍ପିଟାଲ, ଭୁବନେଶ୍ୱର' },
        approval: { status: 'pending', source: 'Reported association (project brief)' },
      },
    ],
    languages: null,
    registration: null,
    experience: null,
  },
  {
    slug: 'biswajit-mishra',
    name: 'Dr. Biswajit Mishra',
    initials: 'BM',
    portrait: null,
    speciality: 'child-health',
    schemaSpecialty: 'Pediatric',
    displayTitle: {
      value: { en: 'Consultant Paediatrician', or: 'ପରାମର୍ଶଦାତା ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ' },
      approval: { status: 'approved', source: BRIEF },
    },
    summary: {
      value: {
        en: 'Paediatric consultation for newborns, infants, children and adolescents — with an emphasis on preventive care, growth and family guidance.',
        or: 'ନବଜାତ, ଛୋଟ ଶିଶୁ, ପିଲା ଓ କିଶୋରଙ୍କ ପାଇଁ ଶିଶୁରୋଗ ପରାମର୍ଶ — ପ୍ରତିରୋଧମୂଳକ ଯତ୍ନ, ବୃଦ୍ଧି ଓ ପରିବାର ମାର୍ଗଦର୍ଶନ ଉପରେ ଗୁରୁତ୍ୱ ଦେଇ।',
      },
      approval: { status: 'draft', source: BRIEF, note: 'Final wording requires doctor approval.' },
    },
    biography: {
      value: [
        {
          en: 'Dr. Biswajit Mishra provides paediatric consultation for newborns, infants, children and adolescents, with an emphasis on preventive care, growth and family guidance.',
          or: 'ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର ନବଜାତ, ଛୋଟ ଶିଶୁ, ପିଲା ଓ କିଶୋରଙ୍କ ପାଇଁ ଶିଶୁରୋଗ ପରାମର୍ଶ ଦିଅନ୍ତି, ପ୍ରତିରୋଧମୂଳକ ଯତ୍ନ, ବୃଦ୍ଧି ଓ ପରିବାର ମାର୍ଗଦର୍ଶନ ଉପରେ ଗୁରୁତ୍ୱ ଦେଇ।',
        },
        {
          en: 'He works closely with parents — answering questions patiently and helping families feel confident about their child’s health at every stage.',
          or: 'ସେ ବାପାମାଆଙ୍କ ସହ ଘନିଷ୍ଠ ଭାବେ କାମ କରନ୍ତି — ଧୈର୍ଯ୍ୟର ସହ ପ୍ରଶ୍ନର ଉତ୍ତର ଦେଇ ପ୍ରତିଟି ପର୍ଯ୍ୟାୟରେ ପିଲାର ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟରେ ପରିବାରକୁ ଆତ୍ମବିଶ୍ୱାସୀ କରନ୍ତି।',
        },
      ],
      approval: { status: 'draft', source: BRIEF, note: 'Proposed bio — final wording requires doctor approval.' },
    },
    qualifications: {
      value: { en: 'MBBS, MD (Paediatrics)', or: 'MBBS, MD (ଶିଶୁରୋଗ)' },
      approval: {
        status: 'pending',
        source: 'Reported in earlier research; MD (Paediatrics) appears in the Odisha clinical establishments register',
        note: 'Confirm with certificates. A DCH was also listed on one directory site.',
      },
    },
    expertise: {
      value: [
        { en: 'Newborn and infant care', or: 'ନବଜାତ ଓ ଛୋଟ ଶିଶୁ ଯତ୍ନ' },
        { en: 'Childhood illnesses', or: 'ପିଲାଦିନର ରୋଗ' },
        { en: 'Vaccination', or: 'ଟୀକାକରଣ' },
        { en: 'Nutrition', or: 'ପୋଷଣ' },
        { en: 'Growth and development', or: 'ବୃଦ୍ଧି ଓ ବିକାଶ' },
        { en: 'Respiratory concerns', or: 'ଶ୍ୱାସ ସମ୍ବନ୍ଧୀୟ ସମସ୍ୟା' },
        { en: 'Allergies', or: 'ଆଲର୍ଜି' },
        { en: 'Adolescent health', or: 'କିଶୋର ସ୍ୱାସ୍ଥ୍ୟ' },
        { en: 'Parenting guidance', or: 'ପିଲା ପାଳନ ମାର୍ଗଦର୍ଶନ' },
      ],
      approval: { status: 'draft', source: BRIEF, note: 'Proposed services — requires doctor approval.' },
    },
    affiliations: [
      {
        label: { en: 'Jagannath Hospital, Bhubaneswar', or: 'ଜଗନ୍ନାଥ ହସ୍ପିଟାଲ, ଭୁବନେଶ୍ୱର' },
        approval: { status: 'pending', source: 'Reported association (project brief)' },
      },
      {
        label: { en: 'Member, IAP Neonatology Chapter', or: 'ସଦସ୍ୟ, IAP ନବଜାତ ଶିଶୁ ଚିକିତ୍ସା ଶାଖା' },
        approval: { status: 'pending', source: 'Reported previously', note: 'Requires current confirmation.' },
      },
    ],
    languages: null,
    registration: {
      value: '12655',
      approval: { status: 'pending', source: 'Reported previously', note: 'Verify before publishing.' },
    },
    experience: null,
  },
];
