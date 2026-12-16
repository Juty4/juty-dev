import { Component } from '@angular/core';
import { EDUCATION } from '../../data/education';

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  protected readonly items = EDUCATION;
}
