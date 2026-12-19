import { TestBed } from '@angular/core/testing';
import { provideFakeTransloco } from '../../testing/fake-transloco';
import { HomeSection } from './home-section';

describe('HomeSection', () => {
  it('should show the translated title in a heading', async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSection],
      providers: [provideFakeTransloco()],
    }).compileComponents();

    const fixture = TestBed.createComponent(HomeSection);
    await fixture.whenStable();
    const h1 = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(h1?.textContent).toContain('Test title');
  });
});
