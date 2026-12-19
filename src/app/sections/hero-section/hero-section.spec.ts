import { TestBed } from '@angular/core/testing';
import { HeroSection } from './hero-section';

describe('HeroSection', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [HeroSection] }).compileComponents();
    const fixture = TestBed.createComponent(HeroSection);
    await fixture.whenStable();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
