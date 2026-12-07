import { Component } from '@angular/core';
import { SKILLS } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  template: `
    <section id="skills" class="section section--alt">
      <div class="container">
        <h2 class="section__title" appReveal><span>02.</span> Skills</h2>

        <div class="skills">
          @for (group of skills; track group.category; let i = $index) {
            <div class="card skills__group" appReveal [revealDelay]="i * 120">
              <h3>{{ group.category }}</h3>
              <ul>
                @for (skill of group.skills; track skill) {
                  <li class="chip">{{ skill }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; }
    .skills__group h3 { margin: 0 0 1.25rem; font-size: 1.15rem; }
    .skills__group ul { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: .6rem; }
    .chip { transition: transform .2s, background-color .2s, color .2s; cursor: default; }
    .chip:hover { transform: translateY(-2px); background: var(--accent); color: #fff; }
  `,
})
export class Skills {
  protected readonly skills = SKILLS;
}
