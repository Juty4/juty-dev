import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';
import { NAV_LINKS } from '../../../data/nav-links';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show every nav link in both the mobile and the desktop menu', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('ul a').length).toBe(NAV_LINKS.length * 2);
  });

  it('should offer a light and a dark theme switch', () => {
    const el = fixture.nativeElement as HTMLElement;
    const values = Array.from(el.querySelectorAll<HTMLInputElement>('input.theme-controller')).map(
      (i) => i.value,
    );
    expect(values).toEqual(['jutylight', 'jutydark']);
  });
});
