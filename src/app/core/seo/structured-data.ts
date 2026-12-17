import { environment } from '../../../environments/environment';
import { CLINIC } from '../config/clinic.config';
import { isApproved } from '../content/content-visibility';
import { BreadcrumbItem, DoctorProfile, LocalizedText } from '../models/content.models';

/**
 * JSON-LD builders. They publish ONLY approved facts: unverified addresses,
 * phone numbers, opening hours, credentials or ratings are never included.
 */

function withUrl(schema: Record<string, unknown>, path: string): Record<string, unknown> {
  const site = (environment.siteUrl ?? '').replace(/\/+$/, '');
  return site ? { ...schema, url: `${site}${path}` } : schema;
}

export function clinicSchema(): object {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: CLINIC.name,
    description: CLINIC.tagline.en,
    medicalSpecialty: ['Obstetric', 'Gynecologic', 'Pediatric'],
  };
  if (isApproved(CLINIC.address)) {
    schema['address'] = {
      '@type': 'PostalAddress',
      // the config holds the full line; split off city, state and PIN for schema.org
      streetAddress: CLINIC.address.value.en.replace(/,\s*Bhubaneswar[\s\S]*$/, ''),
      postalCode: /\b\d{6}\b/.exec(CLINIC.address.value.en)?.[0],
      addressLocality: 'Bhubaneswar',
      addressRegion: 'Odisha',
      addressCountry: 'IN',
    };
  }
  if (isApproved(CLINIC.phone)) schema['telephone'] = `+${CLINIC.phone.value.e164Digits}`;
  if (isApproved(CLINIC.hours) && CLINIC.openingHours.length) {
    schema['openingHoursSpecification'] = CLINIC.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    }));
  }
  if (isApproved(CLINIC.coordinates)) {
    schema['geo'] = {
      '@type': 'GeoCoordinates',
      latitude: CLINIC.coordinates.value.lat,
      longitude: CLINIC.coordinates.value.lng,
    };
  }
  return withUrl(schema, '/');
}

export function physicianSchema(doctor: DoctorProfile): object {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    medicalSpecialty: doctor.schemaSpecialty,
    worksFor: { '@type': 'MedicalClinic', name: CLINIC.name },
  };
  if (isApproved(doctor.displayTitle)) schema['jobTitle'] = doctor.displayTitle.value.en;
  if (isApproved(doctor.qualifications)) schema['hasCredential'] = doctor.qualifications.value.en;
  return withUrl(schema, `/doctors/${doctor.slug}`);
}

export function breadcrumbSchema(
  items: BreadcrumbItem[],
  siteUrl: string,
  label: (t: LocalizedText) => string,
): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label(item.label),
      ...(item.route !== undefined ? { item: `${siteUrl}${item.route}` } : {}),
    })),
  };
}
