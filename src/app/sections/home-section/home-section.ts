import { Component } from '@angular/core';
import { HeroSection } from '../hero-section/hero-section';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [HeroSection, TranslocoPipe],
  selector: 'app-home-section',
  styleUrl: './home-section.css',
  templateUrl: './home-section.html',
})
export class HomeSection {}
