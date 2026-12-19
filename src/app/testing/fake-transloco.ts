import { TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { of } from 'rxjs';

// Loader de mentira para los tests: devuelve unas traducciones fijas sin pedir ningún fichero
class FakeLoader implements TranslocoLoader {
  getTranslation() {
    return of({
      home: { title: 'Test title' },
      footer: { license: 'Licensed under' },
    });
  }
}

export function provideFakeTransloco() {
  return provideTransloco({
    config: { availableLangs: ['en', 'es'], defaultLang: 'en' },
    loader: FakeLoader,
  });
}
