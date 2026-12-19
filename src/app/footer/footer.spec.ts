import { TestBed } from '@angular/core/testing';
import { provideFakeTransloco } from '../testing/fake-transloco';
import { Footer } from './footer';

describe('Footer', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideFakeTransloco()],
    }).compileComponents();

    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should show only the GitHub and LinkedIn icons, in that order', () => {
    const links = Array.from(el.querySelectorAll('nav a'));
    expect(links.map((a) => a.getAttribute('aria-label'))).toEqual(['GitHub', 'LinkedIn']);
    expect(links[0].getAttribute('href')).toContain('github.com/');
    expect(links[1].getAttribute('href')).toContain('linkedin.com/');
  });

  it('should open the social links in a new tab safely', () => {
    for (const a of Array.from(el.querySelectorAll('nav a'))) {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    }
  });

  it('should have no email icon or mailto link', () => {
    expect(el.querySelector('nav button')).toBeNull();
    expect(el.querySelector('a[href^="mailto:"]')).toBeNull();
  });

  it('should show the Creative Commons logo and credit the author under CC BY 4.0', () => {
    const licenseLinks = Array.from(el.querySelectorAll('aside a'));
    expect(licenseLinks.length).toBe(2);
    for (const a of licenseLinks) {
      expect(a.getAttribute('href')).toBe('https://creativecommons.org/licenses/by/4.0/');
    }
    expect(el.querySelector('aside img')?.getAttribute('src')).toBe('img/cc.svg');
    expect(el.querySelector('aside p')?.textContent).toContain('Juty');
    expect(el.querySelector('aside p')?.textContent).toContain('Licensed under');
  });
});
