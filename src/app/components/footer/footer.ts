import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <p>© {{ year }} {{ name }}. Built with Angular &amp; deployed on Vercel.</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  `,
  styles: `
    .footer { border-top: 1px solid var(--border); padding: 2rem 0; color: var(--text-muted); font-size: .9rem; }
    .footer__inner { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
    .footer p { margin: 0; }
    .footer a { color: var(--text-muted); text-decoration: none; transition: color .2s; }
    .footer a:hover { color: var(--accent); }
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  protected readonly name = PROFILE.name;
}
