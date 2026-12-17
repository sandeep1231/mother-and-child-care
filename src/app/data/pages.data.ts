import { BreadcrumbItem, LocalizedText } from '../core/models/content.models';

export const HOME_CRUMB: BreadcrumbItem = { label: { en: 'Home', or: 'ମୂଳପୃଷ୍ଠା' }, route: '/' };

export interface PageCopy {
  title: LocalizedText;
  description: LocalizedText;
}

/** Search titles and descriptions — natural phrasing, no keyword stuffing. */
export const PAGE_META = {
  home: {
    title: {
      en: 'Mother & Child Care | Gynaecology & Paediatrics in Saheed Nagar, Bhubaneswar',
      or: 'Mother & Child Care | ସହିଦ ନଗର, ଭୁବନେଶ୍ୱରରେ ସ୍ତ୍ରୀରୋଗ ଓ ଶିଶୁରୋଗ ଯତ୍ନ',
    },
    description: {
      en: 'Mother and child care in Bhubaneswar: gynaecologist Dr. Sanghamitra Satapathy and paediatrician Dr. Bishwajit Mishra — pregnancy consultation, newborn care and child health in Saheed Nagar.',
      or: 'ଭୁବନେଶ୍ୱରରେ ମା ଓ ଶିଶୁ ଯତ୍ନ: ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞ ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ ଓ ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ର — ସହିଦ ନଗରରେ ଗର୍ଭାବସ୍ଥା ପରାମର୍ଶ, ନବଜାତ ଶିଶୁ ଯତ୍ନ ଓ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ।',
    },
  },
  about: {
    title: { en: 'About Us', or: 'ଆମ ବିଷୟରେ' },
    description: {
      en: 'Mother & Child Care brings women’s health and children’s health together in Saheed Nagar, Bhubaneswar — our philosophy and approach to family care.',
      or: 'Mother & Child Care ସହିଦ ନଗର, ଭୁବନେଶ୍ୱରରେ ମହିଳା ଓ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟକୁ ଏକାଠି ଆଣେ — ପରିବାର ଯତ୍ନ ପ୍ରତି ଆମର ଦର୍ଶନ ଓ ଦୃଷ୍ଟିକୋଣ।',
    },
  },
  doctors: {
    title: { en: 'Our Doctors', or: 'ଆମ ଡାକ୍ତର' },
    description: {
      en: 'Meet Dr. Sanghamitra Satapathy, Obstetrician & Gynaecologist, and Dr. Bishwajit Mishra, Consultant Paediatrician, at Mother & Child Care, Bhubaneswar.',
      or: 'Mother & Child Care, ଭୁବନେଶ୍ୱରରେ ପ୍ରସୂତି ଓ ସ୍ତ୍ରୀରୋଗ ବିଶେଷଜ୍ଞ ଡା. ସଂଘମିତ୍ରା ଶତପଥୀ ଓ ପରାମର୍ଶଦାତା ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞ ଡା. ବିଶ୍ୱଜିତ୍ ମିଶ୍ରଙ୍କୁ ଜାଣନ୍ତୁ।',
    },
  },
  resources: {
    title: { en: 'Resources', or: 'ସୂଚନା' },
    description: {
      en: 'Educational guides on pregnancy, newborn care, vaccination and child health, with answers to common questions.',
      or: 'ଗର୍ଭାବସ୍ଥା, ନବଜାତ ଶିଶୁ ଯତ୍ନ, ଟୀକାକରଣ ଓ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟରେ ଶିକ୍ଷାମୂଳକ ମାର୍ଗଦର୍ଶିକା ଓ ସାଧାରଣ ପ୍ରଶ୍ନର ଉତ୍ତର।',
    },
  },
  gallery: {
    title: { en: 'Gallery', or: 'ଗ୍ୟାଲେରୀ' },
    description: {
      en: 'A look inside Mother & Child Care, Saheed Nagar, Bhubaneswar.',
      or: 'Mother & Child Care, ସହିଦ ନଗର, ଭୁବନେଶ୍ୱରର ଭିତରର ଏକ ଝଲକ।',
    },
  },
  contact: {
    title: { en: 'Contact the Clinic', or: 'କ୍ଲିନିକ୍ ସହ ଯୋଗାଯୋଗ' },
    description: {
      en: 'Contact Mother & Child Care in Saheed Nagar, Bhubaneswar to enquire about a consultation with our gynaecologist or paediatrician.',
      or: 'ଆମ ସ୍ତ୍ରୀରୋଗ କିମ୍ବା ଶିଶୁରୋଗ ବିଶେଷଜ୍ଞଙ୍କ ସହ ପରାମର୍ଶ ବିଷୟରେ ପଚାରିବା ପାଇଁ ସହିଦ ନଗର, ଭୁବନେଶ୍ୱରର Mother & Child Care ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।',
    },
  },
  privacy: {
    title: { en: 'Privacy Notice', or: 'ଗୋପନୀୟତା ସୂଚନା' },
    description: {
      en: 'How the Mother & Child Care website handles information: no forms, no tracking, and health tools that run only in your browser.',
      or: 'Mother & Child Care ୱେବସାଇଟ ସୂଚନା କିପରି ପରିଚାଳନା କରେ: କୌଣସି ଫର୍ମ ନାହିଁ, ଟ୍ରାକିଂ ନାହିଁ, ଏବଂ ସ୍ୱାସ୍ଥ୍ୟ ଉପକରଣ କେବଳ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ।',
    },
  },
  disclaimer: {
    title: { en: 'Medical Disclaimer', or: 'ଚିକିତ୍ସା ସମ୍ବନ୍ଧୀୟ ସୂଚନା' },
    description: {
      en: 'Information on the Mother & Child Care website is educational and does not replace a consultation. In an emergency, seek immediate medical care.',
      or: 'Mother & Child Care ୱେବସାଇଟର ସୂଚନା ଶିକ୍ଷାମୂଳକ ଏବଂ ପରାମର୍ଶର ବିକଳ୍ପ ନୁହେଁ। ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତିରେ ତୁରନ୍ତ ଚିକିତ୍ସା ନିଅନ୍ତୁ।',
    },
  },
  notFound: {
    title: { en: 'Page not found', or: 'ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ' },
    description: {
      en: 'The page you are looking for could not be found.',
      or: 'ଆପଣ ଖୋଜୁଥିବା ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ।',
    },
  },
} satisfies Record<string, PageCopy>;
