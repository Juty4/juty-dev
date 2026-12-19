import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslocoLoader, TranslocoService, provideTransloco } from '@jsverse/transloco';
import { of } from 'rxjs';
import { App } from './app';

// Loader de mentira: devuelve las traducciones vacías sin pedir ningún fichero
class FakeLoader implements TranslocoLoader {
  getTranslation() {
    return of({});
  }
}

function setBrowserLanguage(lang: string): void {
  // Transloco mira primero la lista `languages` y solo si no hay usa `language`
  vi.spyOn(window.navigator, 'languages', 'get').mockReturnValue([lang]);
}

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        provideTransloco({
          config: { availableLangs: ['en', 'es'], defaultLang: 'en' },
          loader: FakeLoader,
        }),
      ],
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the app', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it('should render the nav bar and the footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-nav-bar')).not.toBeNull();
    expect(el.querySelector('app-footer')).not.toBeNull();
  });

  it('should use Spanish when the browser is in Spanish', () => {
    setBrowserLanguage('es-ES');
    TestBed.createComponent(App);
    expect(TestBed.inject(TranslocoService).getActiveLang()).toBe('es');
  });

  it('should fall back to English for any other browser language', () => {
    setBrowserLanguage('fr-FR');
    TestBed.createComponent(App);
    expect(TestBed.inject(TranslocoService).getActiveLang()).toBe('en');
  });
});
