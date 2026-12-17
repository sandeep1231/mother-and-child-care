import { TestBed } from '@angular/core/testing';
import { ARTICLES } from '../../data/articles.data';
import { DOCTORS } from '../../data/doctors.data';
import { MILESTONES, TRIMESTERS, VACCINATION_STAGES } from '../../data/education.data';
import { FAQS } from '../../data/faqs.data';
import { GALLERY } from '../../data/gallery.data';
import { DISCLAIMER_SECTIONS, PRIVACY_SECTIONS } from '../../data/legal.data';
import { PAGE_META } from '../../data/pages.data';
import { SERVICES } from '../../data/services.data';
import { TOPICS } from '../../data/topics.data';
import { CLINIC } from '../config/clinic.config';
import { I18nService, interpolate } from './i18n.service';
import { EN } from './translations.en';
import { OR } from './translations.or';

/** Collects every { en, or } object found anywhere in a data structure. */
function localizedTexts(value: unknown, path = '$', found: { path: string; en: unknown; or: unknown }[] = []) {
  if (Array.isArray(value)) {
    value.forEach((v, i) => localizedTexts(v, `${path}[${i}]`, found));
  } else if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if ('en' in obj && Object.keys(obj).every((k) => k === 'en' || k === 'or')) {
      found.push({ path, en: obj['en'], or: obj['or'] });
    } else {
      for (const [k, v] of Object.entries(obj)) localizedTexts(v, `${path}.${k}`, found);
    }
  }
  return found;
}

describe('translations', () => {
  it('Odia dictionary has exactly the English keys, none empty', () => {
    expect(Object.keys(OR).sort()).toEqual(Object.keys(EN).sort());
    const empty = Object.entries(OR).filter(([, v]) => !v.trim()).map(([k]) => k);
    expect(empty).toEqual([]);
  });

  it('keeps interpolation placeholders consistent between languages', () => {
    const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
    const mismatched = (Object.keys(EN) as (keyof typeof EN)[]).filter(
      (k) => placeholders(EN[k]) !== placeholders(OR[k]),
    );
    expect(mismatched).toEqual([]);
  });

  it('every piece of site content has non-empty English and Odia text', () => {
    const all = localizedTexts({
      CLINIC, DOCTORS, SERVICES, TOPICS, ARTICLES, FAQS, GALLERY, PAGE_META,
      MILESTONES, TRIMESTERS, VACCINATION_STAGES, PRIVACY_SECTIONS, DISCLAIMER_SECTIONS,
    });
    expect(all.length).toBeGreaterThan(300);
    const missing = all.filter((t) => typeof t.en !== 'string' || !t.en.trim() || typeof t.or !== 'string' || !t.or.trim());
    expect(missing.map((m) => m.path)).toEqual([]);
  });

  it('never uses "Book Appointment" wording (brief: Contact Clinic / Enquire)', () => {
    const text = JSON.stringify(EN).toLowerCase();
    expect(text).not.toContain('book appointment');
    expect(text).not.toContain('book an appointment');
  });

  it('interpolates named parameters', () => {
    expect(interpolate('{count} articles', { count: 3 })).toBe('3 articles');
    expect(interpolate('Hi {name}', {})).toBe('Hi {name}');
  });

  it('I18nService switches language and updates <html lang>', () => {
    const i18n = TestBed.inject(I18nService);
    expect(i18n.t('nav.home')).toBe('Home');
    i18n.setLang('or', false);
    expect(i18n.t('nav.home')).toBe('ମୂଳପୃଷ୍ଠା');
    expect(document.documentElement.lang).toBe('or');
    expect(i18n.locale()).toBe('or-IN');
    i18n.setLang('en', false);
  });
});
