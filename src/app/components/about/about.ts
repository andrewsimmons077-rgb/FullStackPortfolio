import { Component } from '@angular/core';
import { PROFILE, SKILLS } from '../../data/portfolio.data';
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

          <div class="about__visual" appReveal [revealDelay]="200" aria-hidden="true">
            <div class="code-wrap">
            <div class="code">
              <div class="code__bar">
                <i></i><i></i><i></i>
                <span>developer.ts</span>
              </div>
              <pre class="code__body"><span class="k">const</span> <span class="v">developer</span> = {{ '{' }}
  <span class="p">name</span>: <span class="s">'{{ profile.name }}'</span>,
  <span class="p">role</span>: <span class="s">'{{ profile.role }}'</span>,
  <span class="p">location</span>: <span class="s">'{{ profile.location }}'</span>,
  <span class="p">stack</span>: [@for (s of stack; track s; let last = $last) {<span class="s">'{{ s }}'</span>@if (!last) {, }}],
  <span class="p">learning</span>: <span class="k">true</span>,
{{ '}' }};<span class="cursor"></span></pre>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about { display: grid; grid-template-columns: 3fr 2fr; gap: 3.5rem; align-items: center; }
    .about__text p { color: var(--text-muted); font-size: 1.075rem; }
    .about__stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem; margin-top: 2rem; }
    .about__stat { text-align: center; padding: 1.25rem .5rem; }
    .about__stat strong { display: block; font-size: 1.9rem; color: var(--accent); }
    .about__stat span { font-size: .85rem; color: var(--text-muted); }

    .about__visual { position: relative; display: flex; justify-content: center; isolation: isolate; }
    .about__visual::before {
      content: ''; position: absolute; inset: 10% 5%; z-index: -2; border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      filter: blur(60px); opacity: .35;
    }

    /* Wrapper holds the outline as a sibling layer, so it sits behind the card. */
    .code-wrap {
      position: relative; width: 100%; max-width: 420px;
      animation: bob 6s ease-in-out infinite;
    }
    .code-wrap::after {
      content: ''; position: absolute; inset: 0; z-index: 0; border-radius: 1rem;
      border: 2px solid var(--accent); transform: translate(16px, 16px); transition: transform .35s ease;
    }
    .code {
      position: relative; z-index: 1; border-radius: 1rem;
      background: var(--bg-elevated); border: 1px solid var(--border); box-shadow: var(--shadow-lg);
      transition: transform .35s ease;
    }
    .code-wrap:hover .code { transform: translate(-4px, -4px); }
    .code-wrap:hover::after { transform: translate(22px, 22px); }
    @keyframes bob { 50% { translate: 0 -8px; } }

    .code__bar {
      display: flex; align-items: center; gap: .4rem; padding: .75rem 1rem;
      border-bottom: 1px solid var(--border);
    }
    .code__bar i { width: 11px; height: 11px; border-radius: 50%; background: #ff5f57; }
    .code__bar i:nth-child(2) { background: #febc2e; }
    .code__bar i:nth-child(3) { background: #28c840; }
    .code__bar span { margin-left: .6rem; font-family: var(--font-mono); font-size: .78rem; color: var(--text-muted); }

    .code__body {
      margin: 0; padding: 1.25rem 1.25rem 1.5rem; white-space: pre-wrap;
      font-family: var(--font-mono); font-size: .82rem; line-height: 1.8; color: var(--text-muted);
    }
    .k { color: var(--accent); }
    .v { color: var(--text); }
    .p { color: var(--text); }
    .s { color: var(--accent-2); }
    .cursor {
      display: inline-block; width: .5em; height: 1.1em; margin-left: 2px; vertical-align: text-bottom;
      background: var(--accent); animation: blink 1.1s steps(1) infinite;
    }
    @keyframes blink { 50% { opacity: 0; } }

    @media (max-width: 768px) {
      .about { grid-template-columns: 1fr; }
      .about__visual { order: -1; }
      .code-wrap::after { transform: translate(10px, 10px); }
    }
  `,
})
export class About {
  protected readonly profile = PROFILE;
  /** First few skills, shown in the code card. */
  protected readonly stack = SKILLS.flatMap((g) => g.skills).slice(0, 3);
}
