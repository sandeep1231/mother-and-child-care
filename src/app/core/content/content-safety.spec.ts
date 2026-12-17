import { TestBed } from '@angular/core/testing';
import { CLINIC } from '../config/clinic.config';
import { ContactLinksService } from '../contact/contact-links.service';
import { clinicSchema, physicianSchema } from '../seo/structured-data';
import { DOCTORS } from '../../data/doctors.data';
import { ContentRepository, StaticContentRepository } from '../../data/content.repository';
import { validateGrowthInput } from '../../shared/tools/growth-notes';
import { isApproved, isVisible, visibleField } from './content-visibility';

describe('content approval rules', () => {
  it('shows approved content only — never drafts or pending details', () => {
    expect(isVisible({ status: 'approved', source: 'x' })).toBe(true);
    expect(isVisible({ status: 'draft', source: 'x' })).toBe(false);
    expect(isVisible({ status: 'pending', source: 'x' })).toBe(false);
    expect(visibleField(DOCTORS[0].biography)).toBeNull(); // draft bio text stays hidden
    expect(visibleField(DOCTORS[0].qualifications)).not.toBeNull(); // approved from the letterhead
    expect(visibleField(DOCTORS[0].displayTitle)).not.toBeNull();
  });

  it('repository hides draft articles and unapproved gallery photos', () => {
    const repo = new StaticContentRepository();
    expect(repo.articles()).toEqual([]);
    expect(repo.gallery()).toEqual([]);
    expect(repo.doctors().length).toBe(2);
  });

  it('shows only the experience and photos the clinic supplied, and never invents languages', () => {
    expect(DOCTORS.map((d) => visibleField(d.experience)?.value.en)).toEqual(['24 years', '25 years']);
    expect(DOCTORS.map((d) => visibleField(d.portrait)?.value)).toEqual([
      '/assets/doctors/sanghamitra-satapathy.jpg',
      '/assets/doctors/bishwajit-mishra.jpg',
    ]);
    for (const d of DOCTORS) expect(d.languages).toBeNull();
  });
});

describe('contact actions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [{ provide: ContentRepository, useClass: StaticContentRepository }] });
  });

  it('offers Call and Directions from the approved letterhead details, but no unverified WhatsApp', () => {
    const links = TestBed.inject(ContactLinksService);
    const actions = links.actions();
    expect(actions.map((a) => a.id)).toEqual(['call', 'directions']);
    expect(actions[0].href).toBe('tel:+916742546694');
    expect(actions[1].href).toContain('Plot%20No.%20693');
    expect(actions.some((a) => a.href.includes('wa.me'))).toBe(false);
    expect(links.phones.map((p) => p.href)).toEqual(['tel:+916742546694', 'tel:+919237859853', 'tel:+917205885417']);
  });

  it('shows nothing that is still unapproved', () => {
    const unapproved = { ...CLINIC.phone!, approval: { status: 'pending' as const, source: 'x' } };
    expect(isApproved(unapproved)).toBe(false);
  });

  it('uses the exact WhatsApp enquiry message from the brief', () => {
    expect(CLINIC.whatsappMessage.en).toBe('Hello, I would like to enquire about a consultation at Mother & Child Care.');
  });
});

describe('structured data', () => {
  it('publishes only the approved address, phone and hours in the clinic JSON-LD', () => {
    const schema = clinicSchema() as Record<string, any>;
    expect(schema['@type']).toBe('MedicalClinic');
    expect(schema['telephone']).toBe('+916742546694');
    expect(schema['address'].streetAddress).toBe('Plot No. 693, 3rd Floor, Behind Silver Streak Restaurant, Saheed Nagar');
    expect(schema['address'].postalCode).toBe('751007');
    expect(schema['openingHoursSpecification']).toHaveLength(2);
    expect(schema['geo']).toBeUndefined(); // no coordinates have been approved
    expect(JSON.stringify(schema)).not.toContain('aggregateRating');
  });

  it('publishes only approved credentials in the physician JSON-LD', () => {
    const json = JSON.stringify(physicianSchema(DOCTORS[1]));
    expect(json).toContain('Dr. Bishwajit Mishra');
    expect(json).toContain('"hasCredential":"MBBS, MD (Paediatrics), SCB Medical College — Gold Medalist"'); // letterhead
    expect(json).not.toContain('IAP'); // pending membership never published
    expect(json).not.toContain('aggregateRating');
  });
});

describe('growth notes validation', () => {
  it('accepts plausible values and rejects out-of-range ones', () => {
    expect(validateGrowthInput({ age: '12', height: '75.5', weight: '9,6' })).toEqual({
      ok: true,
      values: { age: 12, height: 75.5, weight: 9.6 },
    });
    const bad = validateGrowthInput({ age: '300', height: '', weight: '0' });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(Object.keys(bad.errors).sort()).toEqual(['age', 'height', 'weight']);
  });
});
