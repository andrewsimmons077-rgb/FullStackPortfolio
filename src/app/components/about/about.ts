import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  template: `
    <section id="about" class="section">
      <div class="container">
        <h2 class="section__title" appReveal><span>01.</span> About me</h2>

        <div class="about">
          <div class="about__text" appReveal [revealDelay]="100">
            @for (p of profile.about; track $index) {
              <p>{{ p }}</p>
            }
            <div class="about__stats">
              @for (s of profile.stats; track s.label) {
                <div class="card about__stat">
                  <strong>{{ s.value }}</strong>
                  <span>{{ s.label }}</span>
                </div>
              }
            </div>
          </div>

          <div class="about__photo" appReveal [revealDelay]="200">
            <div class="about__photo-frame">
              <!-- Replace with <img src="images/me.jpg" alt="..."> -->
              <span>Photo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about { display: grid; grid-template-columns: 3fr 2fr; gap: 3.5rem; align-items: center; }
    .about__text p { color: var(--text-muted); font-size: 1.075rem; }
    .about__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 2rem; }
    .about__stat { text-align: center; padding: 1.25rem .5rem; }
    .about__stat strong { display: block; font-size: 1.9rem; color: var(--accent); }
    .about__stat span { font-size: .85rem; color: var(--text-muted); }

    .about__photo { display: flex; justify-content: center; }
    .about__photo-frame {
      position: relative; width: 100%; max-width: 320px; aspect-ratio: 1; border-radius: 1.25rem;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      display: grid; place-items: center; color: #fff; font-weight: 600; letter-spacing: .1em;
      text-transform: uppercase; transition: transform .35s ease;
    }
    .about__photo-frame::after {
      content: ''; position: absolute; inset: 0; border: 2px solid var(--accent); border-radius: inherit;
      transform: translate(16px, 16px); z-index: -1; transition: transform .35s ease;
    }
    .about__photo-frame:hover { transform: translate(-4px, -4px); }
    .about__photo-frame:hover::after { transform: translate(22px, 22px); }

    @media (max-width: 768px) {
      .about { grid-template-columns: 1fr; }
      .about__photo { order: -1; }
    }
  `,
})
export class About {
  protected readonly profile = PROFILE;
}
