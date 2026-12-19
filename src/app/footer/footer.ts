import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [TranslocoPipe],
  selector: 'app-footer',
  templateUrl: './footer.html',
  // Cada icono es un fichero de public/img/ pintado con el color del texto (currentColor)
  styles: `
    .icon {
      display: block;
      width: 24px;
      height: 24px;
      background-color: currentColor;
      -webkit-mask: var(--icon) center / contain no-repeat;
      mask: var(--icon) center / contain no-repeat;
    }
    .github { --icon: url(/img/github.svg); }
    .linkedin { --icon: url(/img/linkedin.svg); }
  `,
})
export class Footer {
  protected readonly links = [
    { icon: 'github', label: 'GitHub', href: 'https://github.com/Juty4' },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/juan-antonio-g%C3%B3mez-montesinos-9ab630328/' },
  ];
}
