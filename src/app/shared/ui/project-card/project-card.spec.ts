import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectCard } from './project-card';
import { Project } from '../../../models/project.model';

const PROJECT: Project = {
  slug: 'demo',
  title: 'Proyecto de prueba',
  summary: 'Resumen de prueba',
  tech: ['Angular', 'Tailwind'],
  image: 'https://example.com/captura.png',
  imageAlt: 'Captura de prueba',
  demoUrl: 'https://example.com/demo',
  repoUrl: 'https://example.com/repo',
};

describe('ProjectCard', () => {
  let fixture: ComponentFixture<ProjectCard>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', PROJECT);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should show the title, the summary and one badge per technology', () => {
    expect(el.querySelector('h3')?.textContent).toContain('Proyecto de prueba');
    expect(el.textContent).toContain('Resumen de prueba');
    expect(el.querySelectorAll('.badge').length).toBe(2);
  });

  it('should link to the demo and to the repository', () => {
    const hrefs = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['https://example.com/demo', 'https://example.com/repo']);
  });

  it('should use the image alt text from the data', () => {
    expect(el.querySelector('img')?.getAttribute('alt')).toBe('Captura de prueba');
  });
});
