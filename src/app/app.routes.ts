import { Routes } from '@angular/router';
import { HeroSection } from './sections/hero-section/hero-section';
import { HomeSection } from './sections/home-section/home-section';

export const routes: Routes = [
    {path: "",component: HomeSection,pathMatch: "full"},
    {path: "home",component: HomeSection},
    {path: "hero",component: HeroSection},
    {path: "**",redirectTo: "home",pathMatch: "full"}



];
