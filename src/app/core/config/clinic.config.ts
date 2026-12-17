import { Approval, ClinicConfig } from '../models/content.models';

/** Details printed on the clinic's own letterhead, supplied by the site owner on 17 Dec 2026. */
const LETTERHEAD: Approval = {
  status: 'approved',
  source: 'Clinic letterhead (Mother and Child Care Clinic), supplied by the site owner on 2026-12-17',
};

/**
 * Single source of truth for clinic identity and contact details.
 *
 * Contact actions (Call, WhatsApp, Directions) appear ONLY when a field's
 * approval status is 'approved'. To publish a detail after the clinic confirms
 * it: correct the value, set `status: 'approved'`, and update `source`.
 */
export const CLINIC: ClinicConfig = {
  name: 'Mother & Child Care',
  tagline: { en: 'Gynaecology · Paediatrics', or: 'ସ୍ତ୍ରୀରୋଗ · ଶିଶୁରୋଗ' },
  promise: {
    en: 'From the first heartbeat to every milestone.',
    or: 'ପ୍ରଥମ ହୃଦସ୍ପନ୍ଦନରୁ ପ୍ରତିଟି ମାଇଲଖୁଣ୍ଟ ପର୍ଯ୍ୟନ୍ତ।',
  },
  locality: { en: 'Saheed Nagar, Bhubaneswar, Odisha', or: 'ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା' },
  facilityType: {
    value: { en: 'Clinic', or: 'କ୍ଲିନିକ୍' },
    approval: LETTERHEAD,
  },
  address: {
    value: {
      en: 'Plot No. 693, 3rd Floor, Behind Silver Streak Restaurant, Saheed Nagar, Bhubaneswar, Odisha 751007',
      or: 'ପ୍ଲଟ୍ ନଂ. ୬୯୩, ତୃତୀୟ ମହଲା, ସିଲଭର ଷ୍ଟ୍ରିକ୍ ରେଷ୍ଟୁରାଣ୍ଟ ପଛପଟେ, ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା ୭୫୧୦୦୭',
    },
    approval: LETTERHEAD,
  },
  phone: {
    value: { display: '0674 254 6694', e164Digits: '916742546694' },
    approval: LETTERHEAD,
  },
  mobiles: {
    value: [
      { display: '+91 92378 59853', e164Digits: '919237859853' },
      { display: '+91 72058 85417', e164Digits: '917205885417' },
    ],
    approval: LETTERHEAD,
  },
  emergencyPhones: {
    value: [
      { display: '0674 254 5575', e164Digits: '916742545575' },
      { display: '0674 254 5576', e164Digits: '916742545576' },
      { display: '+91 80930 91301', e164Digits: '918093091301' },
    ],
    approval: LETTERHEAD,
  },
  whatsapp: null,
  coordinates: null,
  hours: {
    value: {
      en: 'Monday, Tuesday & Wednesday: 10:30 AM – 1:00 PM and 5:00 PM – 7:30 PM. Sunday closed.',
      or: 'ସୋମ, ମଙ୍ଗଳ ଓ ବୁଧବାର: ସକାଳ ୧୦:୩୦ – ଅପରାହ୍ନ ୧:୦୦ ଏବଂ ସନ୍ଧ୍ୟା ୫:୦୦ – ୭:୩୦। ରବିବାର ବନ୍ଦ।',
    },
    approval: LETTERHEAD,
  },
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday'], opens: '10:30', closes: '13:00' },
    { days: ['Monday', 'Tuesday', 'Wednesday'], opens: '17:00', closes: '19:30' },
  ],
  appointmentNote: {
    value: {
      en: 'Consultation by appointment only — no consultation over the phone. Please call after 9:00 AM or after 3:00 PM to book an appointment.',
      or: 'କେବଳ ଆପଏଣ୍ଟମେଣ୍ଟ ମାଧ୍ୟମରେ ପରାମର୍ଶ — ଫୋନରେ ପରାମର୍ଶ ଦିଆଯାଏ ନାହିଁ। ଆପଏଣ୍ଟମେଣ୍ଟ ପାଇଁ ଦୟାକରି ସକାଳ ୯:୦୦ ପରେ କିମ୍ବା ଅପରାହ୍ନ ୩:୦୦ ପରେ କଲ୍ କରନ୍ତୁ।',
    },
    approval: LETTERHEAD,
  },
  alsoAt: {
    value: {
      name: { en: 'Jagannath Hospital', or: 'ଜଗନ୍ନାଥ ହସ୍ପିଟାଲ' },
      address: { en: 'Near Rupali Square, Saheed Nagar, Bhubaneswar', or: 'ରୂପାଳି ଛକ ନିକଟ, ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର' },
      hours: {
        en: 'Thursday, Friday & Saturday: 10:30 AM – 1:00 PM and 5:00 PM – 7:00 PM.',
        or: 'ଗୁରୁ, ଶୁକ୍ର ଓ ଶନିବାର: ସକାଳ ୧୦:୩୦ – ଅପରାହ୍ନ ୧:୦୦ ଏବଂ ସନ୍ଧ୍ୟା ୫:୦୦ – ୭:୦୦।',
      },
    },
    approval: LETTERHEAD,
  },
  whatsappMessage: {
    en: 'Hello, I would like to enquire about a consultation at Mother & Child Care.',
    or: 'ନମସ୍କାର, ମୁଁ Mother & Child Care ରେ ପରାମର୍ଶ ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।',
  },
};
