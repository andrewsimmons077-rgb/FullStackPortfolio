import { Component, input } from '@angular/core';
import { PROJECTS, Project } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-project-card',
  template: `
    @let p = project();
    <article class="card project">
      <div class="project__thumb">
        @if (p.image) {
          <img [src]="p.image" [alt]="p.title + ' screenshot'" loading="lazy" />
        } @else {
          <span>{{ p.title }}</span>
        }
      </div>
      <div class="project__body">
        <h3>{{ p.title }}</h3>
        <p>{{ p.description }}</p>
        <ul class="project__tags">
          @for (tag of p.tags; track tag) {
            <li class="chip chip--small">{{ tag }}</li>
          }
        </ul>
        <div class="project__links">
          <a [href]="p.liveUrl" target="_blank" rel="noopener" class="btn btn--small">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 3h7v7M10 14 21 3M21 14v7H3V3h7"/></svg>
            Live demo
          </a>
          <a [href]="p.repoUrl" target="_blank" rel="noopener" class="btn btn--small btn--ghost">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .project { padding: 0; overflow: hidden; height: 100%; display: flex; flex-direction: column; }
    .project:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); border-color: var(--accent); }
    .project__thumb {
      aspect-ratio: 16 / 9; display: grid; place-items: center; overflow: hidden;
      background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 70%, #000), var(--accent-2));
      color: #fff; font-weight: 700; font-size: 1.3rem;
    }
    .project__thumb img, .project__thumb span { width: 100%; height: 100%; object-fit: cover; display: grid; place-items: center; transition: transform .5s ease; }
    .project:hover .project__thumb img, .project:hover .project__thumb span { transform: scale(1.06); }
    .project__body { padding: 1.5rem; display: flex; flex-direction: column; flex: 1; }
    .project__body h3 { margin: 0 0 .5rem; }
    .project__body p { color: var(--text-muted); margin: 0 0 1rem; flex: 1; }
    .project__tags { list-style: none; padding: 0; margin: 0 0 1.25rem; display: flex; flex-wrap: wrap; gap: .4rem; }
    .project__links { display: flex; gap: .75rem; flex-wrap: wrap; }
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
}

@Component({
  selector: 'app-projects',
  imports: [ProjectCard, RevealDirective],
  template: `
    <section id="projects" class="section">
      <div class="container">
        <h2 class="section__title" appReveal><span>03.</span> Projects</h2>
        <div class="projects">
          @for (project of projects; track project.title; let i = $index) {
            <app-project-card [project]="project" appReveal [revealDelay]="(i % 2) * 120" />
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .projects { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.75rem; }
    @media (max-width: 400px) { .projects { grid-template-columns: 1fr; } }
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
}
