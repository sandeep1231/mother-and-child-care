import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { ContentRepository, StaticContentRepository } from './data/content.repository';
import { GALLERY_PUBLISHED } from './data/gallery.data';

/** Every public route renders a page with a main heading. */
const PAGES: [path: string, heading: RegExp][] = [
  ['/', /first heartbeat/i],
  ['/about', /grows with your family/i],
  ['/doctors', /personal touch/i],
  ['/doctors/sanghamitra-satpathy', /Sanghamitra Satapathy/],
  ['/doctors/biswajit-mishra', /Bishwajit Mishra/],
  ['/womens-health', /woman’s life/i],
  ['/maternity-care', /during and after pregnancy/i],
  ['/child-health', /grow healthy/i],
  ['/newborn-care', /first weeks/i],
  ['/vaccination', /one visit at a time/i],
  ['/pregnancy-journey', /forty weeks/i],
  ['/growth-development', /every milestone/i],
  ['/resources', /guides for women/i],
  ['/gallery', GALLERY_PUBLISHED ? /inside mother & child care/i : /could not be found/i],
  ['/contact', /contact the clinic/i],
  ['/privacy', /privacy notice/i],
  ['/disclaimer', /medical disclaimer/i],
  ['/doctors/unknown-doctor', /could not be found/i],
  ['/resources/unpublished-article', /could not be found/i],
  ['/no-such-page', /could not be found/i],
];

describe('routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: ContentRepository, useClass: StaticContentRepository },
      ],
    });
  });

  for (const [path, heading] of PAGES) {
    it(`renders ${path}`, async () => {
      const harness = await RouterTestingHarness.create();
      await harness.navigateByUrl(path);
      await harness.fixture.whenStable();
      const h1 = (harness.routeNativeElement as HTMLElement).querySelector('h1');
      expect(h1?.textContent ?? '').toMatch(heading);
    });
  }

  it('shows letterhead-approved credentials but never unverified ones', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/doctors/biswajit-mishra');
    await harness.fixture.whenStable();
    const el = harness.routeNativeElement as HTMLElement;
    expect(el.textContent).toContain('Dr. Bishwajit Mishra');
    expect(el.textContent).toContain('12655'); // registration from the clinic letterhead
    expect(el.textContent).toContain('SCB Medical College');
    expect(el.textContent).toContain('25 years');
    expect(el.textContent).toContain('Hi-Tech Medical College');
    expect(el.textContent).toContain('PALS');
    expect(el.textContent).not.toContain('IAP'); // pending membership stays hidden
    expect(el.textContent).not.toContain('works closely with parents'); // draft biography stays hidden
  });
});
