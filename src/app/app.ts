import { Component } from '@angular/core';
import { Header } from './core/layout/header/header';
import { Footer } from './core/layout/footer/footer';
import { Hero } from './features/hero/hero';
import { Education } from './features/education/education';
import { Stack } from './features/stack/stack';
import { Projects } from './features/projects/projects';
import { Contact } from './features/contact/contact';

@Component({
  imports: [Header, Hero, Education, Stack, Projects, Contact, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
