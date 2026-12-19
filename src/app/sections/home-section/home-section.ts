import { Component } from '@angular/core';
import { HeroSection } from '../hero-section/hero-section';

@Component({
  imports: [HeroSection],
  selector: 'app-home-section',
  styleUrl: './home-section.css',
  templateUrl: './home-section.html',
})
export class HomeSection {}
