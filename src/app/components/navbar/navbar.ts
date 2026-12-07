import { Component, HostListener, inject, signal } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  template: `
    <header class="nav" [class.nav--scrolled]="scrolled()">
      <div class="container nav__inner">
        <a href="#top" class="nav__logo">{{ initials }}<span>.</span></a>

        <nav class="nav__links" [class.nav__links--open]="menuOpen()">
          @for (link of links; track link.href) {
            <a [href]="link.href" (click)="menuOpen.set(false)">{{ link.label }}</a>
          }
          <a class="btn btn--small" [href]="resumeUrl" download (click)="menuOpen.set(false)">Resume</a>
        </nav>

        <div class="nav__actions">
          <button
            class="icon-btn"
            (click)="theme.toggle()"
            [attr.aria-label]="theme.theme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            @if (theme.theme() === 'dark') {
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            } @else {
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
            }
          </button>
          <button class="icon-btn nav__burger" (click)="menuOpen.update(o => !o)" aria-label="Toggle menu">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    .nav {
      position: fixed; inset: 0 0 auto 0; z-index: 50;
      transition: background-color .3s, box-shadow .3s, backdrop-filter .3s;
    }
    .nav--scrolled {
      background: color-mix(in srgb, var(--bg) 80%, transparent);
      backdrop-filter: blur(12px);
      box-shadow: 0 1px 0 var(--border);
    }
    .nav__inner { display: flex; align-items: center; justify-content: space-between; height: 72px; }
    .nav__logo { font-weight: 800; font-size: 1.4rem; color: var(--text); text-decoration: none; }
    .nav__logo span { color: var(--accent); }
    .nav__links { display: flex; align-items: center; gap: 1.75rem; }
    .nav__links a:not(.btn) {
      color: var(--text-muted); text-decoration: none; font-weight: 500; position: relative;
      transition: color .2s;
    }
    .nav__links a:not(.btn)::after {
      content: ''; position: absolute; left: 0; bottom: -4px; height: 2px; width: 0;
      background: var(--accent); transition: width .25s ease;
    }
    .nav__links a:not(.btn):hover { color: var(--text); }
    .nav__links a:not(.btn):hover::after { width: 100%; }
    .nav__actions { display: flex; gap: .5rem; margin-left: 1rem; }
    .nav__burger { display: none; }

    @media (max-width: 768px) {
      .nav__burger { display: inline-flex; }
      .nav__links {
        position: absolute; top: 72px; left: 0; right: 0; flex-direction: column; gap: 1.25rem;
        padding: 1.5rem; background: var(--bg-elevated); border-bottom: 1px solid var(--border);
        transform: translateY(-8px); opacity: 0; pointer-events: none;
        transition: opacity .25s, transform .25s;
      }
      .nav__links--open { transform: none; opacity: 1; pointer-events: auto; }
      .nav__actions { margin-left: auto; }
    }
  `,
})
export class Navbar {
  protected readonly theme = inject(ThemeService);
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly resumeUrl = PROFILE.resumeUrl;
  protected readonly initials = PROFILE.name
    .split(' ')
    .map((p) => p[0])
    .join('');

  protected readonly links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 10);
  }
}
