import { Component } from '@angular/core';
import { NavBar } from './nav-bar/nav-bar';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { inject } from '@angular/core';
import { TranslocoService, getBrowserLang } from '@jsverse/transloco';
   
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [NavBar, RouterOutlet, Footer],
})
export class App {
  private transloco = inject(TranslocoService);

  constructor(){
  
    const navegador = getBrowserLang();
    this.transloco.setActiveLang(navegador === 'es' ? 'es' : 'en');
  
  }

}
