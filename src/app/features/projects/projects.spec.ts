import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projects } from './projects';
import { PROJECTS } from '../../data/projects';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render one card per project in the data list', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-project-card').length).toBe(PROJECTS.length);
  });
});
