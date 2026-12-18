import { Component } from '@angular/core';
import { NavBar } from './nav-bar/nav-bar';
import { RouterOutlet } from '@angular/router';
import { HeroSection } from './sections/hero-section/hero-section';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [NavBar, RouterOutlet, HeroSection],
})
export class App {}
