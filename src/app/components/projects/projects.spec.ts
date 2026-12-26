import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Projects } from './projects';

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

  it('presents Wawa Qhali as the featured project, with its repository', () => {
    const el = fixture.nativeElement as HTMLElement;
    const featured = el.querySelector('.case');
    expect(featured?.querySelector('h3')?.textContent).toContain('Wawa Qhali');
    expect(featured?.querySelector('a[href="https://github.com/WawaQhali"]')).toBeTruthy();
    expect(featured?.querySelectorAll('.pipeline li').length).toBe(6);
  });
});
