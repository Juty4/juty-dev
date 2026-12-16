import { Component } from '@angular/core';
import { STACK } from '../../data/stack';

@Component({
  selector: 'app-stack',
  templateUrl: './stack.html',
  styleUrl: './stack.css',
})
export class Stack {
  protected readonly groups = STACK;
}
