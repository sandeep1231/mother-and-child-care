import { ContentSection } from '../core/models/content.models';

/** Accurate to how this Phase 1 frontend works. Update if analytics, forms or a backend are added. */
export const PRIVACY_SECTIONS: ContentSection[] = [
  {
    heading: { en: 'What this website collects', or: 'ଏହି ୱେବସାଇଟ କ’ଣ ସଂଗ୍ରହ କରେ' },
    paragraphs: [
      {
        en: 'This website does not have accounts, contact forms, online booking or patient records, and it does not collect your name, phone number or health information.',
        or: 'ଏହି ୱେବସାଇଟରେ ଆକାଉଣ୍ଟ, ଯୋଗାଯୋଗ ଫର୍ମ, ଅନଲାଇନ୍ ବୁକିଂ କିମ୍ବା ରୋଗୀ ରେକର୍ଡ ନାହିଁ, ଏବଂ ଏହା ଆପଣଙ୍କ ନାମ, ଫୋନ୍ ନମ୍ବର କିମ୍ବା ସ୍ୱାସ୍ଥ୍ୟ ସୂଚନା ସଂଗ୍ରହ କରେ ନାହିଁ।',
      },
    ],
  },
  {
    heading: { en: 'Health tools', or: 'ସ୍ୱାସ୍ଥ୍ୟ ଉପକରଣ' },
    paragraphs: [
      {
        en: 'The due-date calculator and growth notes work entirely in your browser. What you enter is not stored and is not sent anywhere; it is cleared when you leave the page.',
        or: 'ପ୍ରସବ ତାରିଖ ହିସାବ ଓ ବୃଦ୍ଧି ଟିପ୍ପଣୀ ସମ୍ପୂର୍ଣ୍ଣ ଭାବେ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ କାମ କରେ। ଆପଣ ଯାହା ଦିଅନ୍ତି ତାହା ସଞ୍ଚିତ ହୁଏ ନାହିଁ କିମ୍ବା କେଉଁଠିକୁ ପଠାଯାଏ ନାହିଁ; ପୃଷ୍ଠା ଛାଡ଼ିଲେ ହଟିଯାଏ।',
      },
    ],
  },
  {
    heading: { en: 'Chat assistant', or: 'ଚାଟ୍ ସହାୟକ' },
    paragraphs: [
      {
        en: 'The chat assistant answers common questions from prepared answers that are built into this website. It runs only in your browser: what you type is not sent to the clinic or to any other service, is not saved, and is cleared when you close the page. Please do not type personal or health details into it.',
        or: 'ଚାଟ୍ ସହାୟକ ଏହି ୱେବସାଇଟରେ ଥିବା ପ୍ରସ୍ତୁତ ଉତ୍ତରରୁ ସାଧାରଣ ପ୍ରଶ୍ନର ଉତ୍ତର ଦିଏ। ଏହା କେବଳ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ଚାଲେ: ଆପଣ ଯାହା ଲେଖନ୍ତି ତାହା କ୍ଲିନିକ୍ କିମ୍ବା ଅନ୍ୟ କୌଣସି ସେବାକୁ ପଠାଯାଏ ନାହିଁ, ସଞ୍ଚିତ ହୁଏ ନାହିଁ ଏବଂ ପୃଷ୍ଠା ବନ୍ଦ କଲେ ହଟିଯାଏ। ଦୟାକରି ଏଥିରେ ବ୍ୟକ୍ତିଗତ କିମ୍ବା ସ୍ୱାସ୍ଥ୍ୟ ବିବରଣୀ ଲେଖନ୍ତୁ ନାହିଁ।',
      },
    ],
  },
  {
    heading: { en: 'Cookies and analytics', or: 'କୁକିଜ୍ ଓ ଆନାଲିଟିକ୍ସ' },
    paragraphs: [
      {
        en: 'We do not use analytics, advertising or tracking cookies. Your language choice (English or Odia) is remembered in your browser’s local storage so the site opens in your language next time. You can clear it at any time in your browser settings.',
        or: 'ଆମେ ଆନାଲିଟିକ୍ସ, ବିଜ୍ଞାପନ କିମ୍ବା ଟ୍ରାକିଂ କୁକିଜ୍ ବ୍ୟବହାର କରୁନାହୁଁ। ଆପଣଙ୍କ ଭାଷା ପସନ୍ଦ (ଇଂରାଜୀ କିମ୍ବା ଓଡ଼ିଆ) ଆପଣଙ୍କ ବ୍ରାଉଜରର ଲୋକାଲ୍ ଷ୍ଟୋରେଜରେ ମନେ ରଖାଯାଏ, ଯାହାଫଳରେ ପରବର୍ତ୍ତୀ ଥର ସାଇଟ ଆପଣଙ୍କ ଭାଷାରେ ଖୋଲେ। ଆପଣ ବ୍ରାଉଜର ସେଟିଂସରେ ଯେକୌଣସି ସମୟରେ ଏହା ହଟାଇପାରିବେ।',
      },
    ],
  },
  {
    heading: { en: 'Links to other services', or: 'ଅନ୍ୟ ସେବାର ଲିଙ୍କ୍' },
    paragraphs: [
      {
        en: 'If you choose to call, message on WhatsApp or open directions in a maps app, that service’s own privacy policy applies. Please do not send medical records or personal health details by message.',
        or: 'ଯଦି ଆପଣ କଲ୍ କରନ୍ତି, ହ୍ୱାଟସଆପରେ ମେସେଜ୍ କରନ୍ତି କିମ୍ବା ମାନଚିତ୍ର ଆପରେ ରାସ୍ତା ଖୋଲନ୍ତି, ସେହି ସେବାର ନିଜସ୍ୱ ଗୋପନୀୟତା ନୀତି ଲାଗୁ ହୁଏ। ଦୟାକରି ମେସେଜରେ ଚିକିତ୍ସା ରେକର୍ଡ କିମ୍ବା ବ୍ୟକ୍ତିଗତ ସ୍ୱାସ୍ଥ୍ୟ ବିବରଣୀ ପଠାନ୍ତୁ ନାହିଁ।',
      },
    ],
  },
  {
    heading: { en: 'Questions', or: 'ପ୍ରଶ୍ନ' },
    paragraphs: [
      {
        en: 'For questions about this notice, please contact the clinic using the details on the Contact page.',
        or: 'ଏହି ସୂଚନା ବିଷୟରେ ପ୍ରଶ୍ନ ପାଇଁ ଦୟାକରି ଯୋଗାଯୋଗ ପୃଷ୍ଠାର ବିବରଣୀ ବ୍ୟବହାର କରି କ୍ଲିନିକ୍ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।',
      },
    ],
  },
];

export const DISCLAIMER_SECTIONS: ContentSection[] = [
  {
    heading: { en: 'Educational information only', or: 'କେବଳ ଶିକ୍ଷାମୂଳକ ସୂଚନା' },
    paragraphs: [
      {
        en: 'The information on this website is for general education. It does not replace a consultation, diagnosis or treatment by a qualified doctor who knows your situation.',
        or: 'ଏହି ୱେବସାଇଟର ସୂଚନା ସାଧାରଣ ଶିକ୍ଷା ପାଇଁ। ଏହା ଆପଣଙ୍କ ପରିସ୍ଥିତି ଜାଣିଥିବା ଯୋଗ୍ୟ ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ, ରୋଗ ନିର୍ଣ୍ଣୟ କିମ୍ବା ଚିକିତ୍ସାର ବିକଳ୍ପ ନୁହେଁ।',
      },
    ],
  },
  {
    heading: { en: 'In an emergency', or: 'ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତିରେ' },
    callout: {
      en: 'For urgent or emergency symptoms, seek immediate medical care: call 112 (emergency) or 108 (ambulance), or go to the nearest hospital emergency department. Do not rely on this website in an emergency.',
      or: 'ଜରୁରୀ କିମ୍ବା ଜରୁରୀକାଳୀନ ଲକ୍ଷଣ ପାଇଁ ତୁରନ୍ତ ଚିକିତ୍ସା ନିଅନ୍ତୁ: ୧୧୨ (ଜରୁରୀକାଳୀନ) କିମ୍ବା ୧୦୮ (ଆମ୍ବୁଲାନ୍ସ) କୁ କଲ୍ କରନ୍ତୁ, କିମ୍ବା ନିକଟତମ ହସ୍ପିଟାଲର ଜରୁରୀକାଳୀନ ବିଭାଗକୁ ଯାଆନ୍ତୁ। ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତିରେ ଏହି ୱେବସାଇଟ ଉପରେ ନିର୍ଭର କରନ୍ତୁ ନାହିଁ।',
    },
  },
  {
    heading: { en: 'Health tools', or: 'ସ୍ୱାସ୍ଥ୍ୟ ଉପକରଣ' },
    paragraphs: [
      {
        en: 'The due-date calculator gives an estimate based on a typical 28-day cycle. Vaccination and milestone pages are general guidance. None of these tools provide a diagnosis or personalised medical advice.',
        or: 'ପ୍ରସବ ତାରିଖ ହିସାବ ସାଧାରଣ ୨୮ ଦିନିଆ ଚକ୍ର ଆଧାରରେ ଏକ ଆକଳନ ଦିଏ। ଟୀକାକରଣ ଓ ମାଇଲଖୁଣ୍ଟ ପୃଷ୍ଠା ସାଧାରଣ ମାର୍ଗଦର୍ଶନ। ଏହି ଉପକରଣଗୁଡ଼ିକ ରୋଗ ନିର୍ଣ୍ଣୟ କିମ୍ବା ବ୍ୟକ୍ତିଗତ ଚିକିତ୍ସା ପରାମର୍ଶ ଦିଏ ନାହିଁ।',
      },
    ],
  },
  {
    heading: { en: 'Emergencies', or: 'ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତି' },
    paragraphs: [
      {
        en: 'This website does not present Mother & Child Care as an emergency facility. In an emergency, call 112 or 108, or go to the nearest hospital emergency department.',
        or: 'ଏହି ୱେବସାଇଟ Mother & Child Care କୁ ଜରୁରୀକାଳୀନ ସୁବିଧା ଭାବେ ଉପସ୍ଥାପନ କରେ ନାହିଁ। ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତିରେ ୧୧୨ କିମ୍ବା ୧୦୮ କୁ କଲ୍ କରନ୍ତୁ, କିମ୍ବା ନିକଟତମ ହସ୍ପିଟାଲର ଜରୁରୀକାଳୀନ ବିଭାଗକୁ ଯାଆନ୍ତୁ।',
      },
    ],
  },
  {
    heading: { en: 'Accuracy', or: 'ସଠିକତା' },
    paragraphs: [
      {
        en: 'We review content regularly, but medical guidance changes over time. Always follow the advice your own doctor gives you.',
        or: 'ଆମେ ନିୟମିତ ବିଷୟବସ୍ତୁ ସମୀକ୍ଷା କରୁ, କିନ୍ତୁ ଚିକିତ୍ସା ମାର୍ଗଦର୍ଶନ ସମୟ ସହ ବଦଳେ। ସର୍ବଦା ଆପଣଙ୍କ ନିଜ ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ଅନୁସରଣ କରନ୍ତୁ।',
      },
    ],
  },
];
