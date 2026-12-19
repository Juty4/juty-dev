import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavBar } from './nav-bar';

describe('NavBar', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavBar],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(NavBar);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should show the Juty button linking to the home page', () => {
    const brand = el.querySelector('a');
    expect(brand?.textContent).toContain('Juty');
    expect(brand?.getAttribute('href')).toBe('/');
  });

  it('should offer the three themes as radio buttons of the same group', () => {
    const radios = Array.from(el.querySelectorAll<HTMLInputElement>('input.theme-controller'));
    expect(radios.map((r) => r.value)).toEqual(['jutylight', 'jutydark', 'juty']);
    expect(new Set(radios.map((r) => r.name)).size).toBe(1);
  });
});
