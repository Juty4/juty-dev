import { Component } from '@angular/core';
import { NAV_LINKS } from '../../../data/nav-links';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly links = NAV_LINKS;
}
