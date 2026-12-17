import { DoctorProfile } from '../core/models/content.models';

const BRIEF = 'Project brief (Phase 1)';
/** Printed on the clinic's own letterhead, supplied by the site owner on 2026-12-17. */
const LETTERHEAD = { status: 'approved' as const, source: 'Clinic letterhead, supplied by the site owner on 2026-12-17' };
/** Doctor profile details (qualifications, experience, key areas) supplied by the site owner on 2026-12-17. */
const PROFILE = { status: 'approved' as const, source: 'Doctor profile details supplied by the site owner on 2026-12-17' };
/** Doctor photographs supplied by the site owner on 2026-12-17 (192×200 px — replace with larger originals when available). */
const PROFILE_PHOTO = { status: 'approved' as const, source: 'Doctor photos supplied by the site owner on 2026-12-17' };

/**
 * Doctor profiles. Names are working spellings from the brief.
 * Every qualification, registration, affiliation and service claim must be approved
 * by the doctor before publication; unconfirmed fields are hidden in production.
 */
export const DOCTORS: DoctorProfile[] = [
  {
    slug: 'sanghamitra-satpathy',
    name: 'Dr. Sanghamitra Satapathy',
    initials: 'SS',
    portrait: { value: '/assets/doctors/sanghamitra-satapathy.jpg', approval: PROFILE_PHOTO },
    speciality: 'womens-health',
    schemaSpecialty: 'Obstetric',
    displayTitle: {
      value: { en: 'Obstetrician & Gynaecologist', or: 'ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞ' },
      approval: { status: 'approved', source: BRIEF },
    },
    summary: {
      value: {
        en: 'Obstetrician & gynaecologist with 24 years of experience, focused on laparoscopy, high-risk obstetrics, infertility and overall women’s health.',
        or: '୨୪ ବର୍ଷର ଅଭିଜ୍ଞତା ସମ୍ପନ୍ନ ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞ — ଲାପ୍ରୋସ୍କୋପି, ଉଚ୍ଚ ଆଶଙ୍କାଯୁକ୍ତ ପ୍ରସୂତି, ବନ୍ଧ୍ୟତା ଓ ସାମଗ୍ରିକ ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ ଉପରେ ଧ୍ୟାନ।',
      },
      approval: PROFILE,
    },
    biography: {
      value: [
        {
          en: 'Dr. Sanghamitra Satapathy provides specialist consultation for women across different stages of life, with a focus on pregnancy, maternal wellness and gynaecological health.',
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
      value: {
        en: 'MBBS, MD (Obstetrics & Gynaecology), Diploma in Laparoscopy (Verona)',
        or: 'MBBS, MD (ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ), ଲାପ୍ରୋସ୍କୋପିରେ ଡିପ୍ଲୋମା (ଭେରୋନା)',
      },
      approval: PROFILE, // letterhead (MBBS, MD O&G) + profile details (laparoscopy diploma)
    },
    expertise: {
      value: [
        { en: 'Laparoscopy', or: 'ଲାପ୍ରୋସ୍କୋପି' },
        { en: 'High-risk obstetrics', or: 'ଉଚ୍ଚ ଆଶଙ୍କାଯୁକ୍ତ ପ୍ରସୂତି' },
        { en: 'Infertility', or: 'ବନ୍ଧ୍ୟତା' },
        { en: 'Overall women’s health', or: 'ସାମଗ୍ରିକ ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ' },
      ],
      approval: PROFILE,
    },
    affiliations: [
      {
        label: { en: 'Mother & Child Care, Saheed Nagar — Mon, Tue & Wed', or: 'Mother & Child Care, ସହିଦ ନଗର — ସୋମ, ମଙ୍ଗଳ ଓ ବୁଧ' },
        approval: LETTERHEAD,
      },
      {
        label: { en: 'Jagannath Hospital, near Rupali Square — Thu, Fri & Sat', or: 'ଜଗନ୍ନାଥ ହସ୍ପିଟାଲ, ରୂପାଳି ଛକ ନିକଟ — ଗୁରୁ, ଶୁକ୍ର ଓ ଶନି' },
        approval: LETTERHEAD,
      },
    ],
    training: [],
    languages: null,
    registration: { value: '12949', approval: LETTERHEAD },
    experience: { value: { en: '24 years', or: '୨୪ ବର୍ଷ' }, approval: PROFILE },
  },
  {
    slug: 'biswajit-mishra',
    name: 'Dr. Bishwajit Mishra',
    initials: 'BM',
    portrait: { value: '/assets/doctors/bishwajit-mishra.jpg', approval: PROFILE_PHOTO },
    speciality: 'child-health',
    schemaSpecialty: 'Pediatric',
    displayTitle: {
      value: { en: 'Consultant Paediatrician', or: 'ପରାମର୍ଶଦାତା ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ' },
      approval: { status: 'approved', source: BRIEF },
    },
    summary: {
      value: {
        en: 'Paediatrician with 25 years of experience and Professor of Paediatrics at Hi-Tech Medical College — general paediatrics, vaccination, neonatology and critical care.',
        or: '୨୫ ବର୍ଷର ଅଭିଜ୍ଞତା ସମ୍ପନ୍ନ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ଏବଂ ହାଇଟେକ୍ ମେଡିକାଲ କଲେଜରେ ଶିଶୁରୋଗ ପ୍ରଫେସର — ସାଧାରଣ ଶିଶୁରୋଗ, ଟୀକାକରଣ, ନବଜାତ ଶିଶୁ ଚିକିତ୍ସା ଓ ଗୁରୁତର ଯତ୍ନ।',
      },
      approval: PROFILE,
    },
    biography: {
      value: [
        {
          en: 'Dr. Bishwajit Mishra provides paediatric consultation for newborns, infants, children and adolescents, with an emphasis on preventive care, growth and family guidance.',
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
      value: {
        en: 'MBBS, MD (Paediatrics), SCB Medical College — Gold Medalist',
        or: 'MBBS, MD (ଶିଶୁରୋଗ), SCB ମେଡିକାଲ କଲେଜ — ସ୍ୱର୍ଣ୍ଣପଦକ ପ୍ରାପ୍ତ',
      },
      approval: PROFILE, // letterhead (MBBS, MD, gold medal) + profile details (SCB Medical College)
    },
    expertise: {
      value: [
        { en: 'General paediatrics', or: 'ସାଧାରଣ ଶିଶୁରୋଗ ଚିକିତ୍ସା' },
        { en: 'Vaccination', or: 'ଟୀକାକରଣ' },
        { en: 'Neonatology', or: 'ନବଜାତ ଶିଶୁ ଚିକିତ୍ସା' },
        { en: 'Paediatric critical care', or: 'ଶିଶୁ ଗୁରୁତର ଯତ୍ନ' },
      ],
      approval: PROFILE,
    },
    affiliations: [
      {
        label: { en: 'Mother & Child Care, Saheed Nagar — Mon, Tue & Wed', or: 'Mother & Child Care, ସହିଦ ନଗର — ସୋମ, ମଙ୍ଗଳ ଓ ବୁଧ' },
        approval: LETTERHEAD,
      },
      {
        label: { en: 'Jagannath Hospital, near Rupali Square — Thu, Fri & Sat', or: 'ଜଗନ୍ନାଥ ହସ୍ପିଟାଲ, ରୂପାଳି ଛକ ନିକଟ — ଗୁରୁ, ଶୁକ୍ର ଓ ଶନି' },
        approval: LETTERHEAD,
      },
    ],
    training: [
      {
        label: {
          en: 'Professor, Department of Paediatrics, Hi-Tech Medical College, Bhubaneswar',
          or: 'ପ୍ରଫେସର, ଶିଶୁରୋଗ ବିଭାଗ, ହାଇଟେକ୍ ମେଡିକାଲ କଲେଜ, ଭୁବନେଶ୍ୱର',
        },
        approval: PROFILE,
      },
      {
        label: { en: 'Trained in NALS (Neonatal Advanced Life Support)', or: 'NALS (ନବଜାତ ଶିଶୁ ଉନ୍ନତ ଜୀବନ ସହାୟତା) ରେ ପ୍ରଶିକ୍ଷିତ' },
        approval: LETTERHEAD,
      },
      {
        label: { en: 'Instructor, East Zone PALS (Paediatric Advanced Life Support)', or: 'ପ୍ରଶିକ୍ଷକ, ପୂର୍ବାଞ୍ଚଳ PALS (ଶିଶୁ ଉନ୍ନତ ଜୀବନ ସହାୟତା)' },
        approval: LETTERHEAD,
      },
      {
        label: { en: 'Member, IAP Neonatology Chapter', or: 'ସଦସ୍ୟ, IAP ନବଜାତ ଶିଶୁ ଚିକିତ୍ସା ଶାଖା' },
        approval: { status: 'pending', source: 'Reported previously', note: 'Not on the letterhead — requires confirmation.' },
      },
    ],
    languages: null,
    registration: { value: '12655', approval: LETTERHEAD },
    experience: { value: { en: '25 years', or: '୨୫ ବର୍ଷ' }, approval: PROFILE },
  },
];
