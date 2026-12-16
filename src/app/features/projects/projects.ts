import { Component } from '@angular/core';
import { PROJECTS } from '../../data/projects';
import { ProjectCard } from '../../shared/ui/project-card/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly projects = PROJECTS;
}
