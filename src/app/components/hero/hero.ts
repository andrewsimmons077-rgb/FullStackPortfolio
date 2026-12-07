import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  template: `
    <section id="top" class="hero">
      <div class="hero__blob hero__blob--1"></div>
      <div class="hero__blob hero__blob--2"></div>

      <div class="container hero__content">
        <p class="hero__eyebrow fade-up" style="--d: 0ms">Hi, my name is</p>
        <h1 class="hero__title fade-up" style="--d: 100ms">{{ profile.name }}.</h1>
        <h2 class="hero__subtitle fade-up" style="--d: 200ms">
          <span class="gradient-text">{{ profile.role }}</span>
        </h2>
        <p class="hero__tagline fade-up" style="--d: 300ms">{{ profile.tagline }}</p>

        <div class="hero__cta fade-up" style="--d: 400ms">
          <a href="#projects" class="btn">View my work</a>
          <a [href]="profile.resumeUrl" download class="btn btn--ghost">Download resume</a>
        </div>
      </div>

      <a href="#about" class="hero__scroll" aria-label="Scroll to about section">
        <span></span>
      </a>
    </section>
  `,
  styles: `
    .hero {
      position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden;
    }
    .hero__content { position: relative; z-index: 1; }
    .hero__eyebrow { color: var(--accent); font-family: var(--font-mono); margin: 0 0 1rem; }
    .hero__title { font-size: clamp(2.75rem, 8vw, 5.5rem); line-height: 1.05; margin: 0; letter-spacing: -0.03em; }
    .hero__subtitle { font-size: clamp(1.5rem, 4vw, 2.75rem); margin: .5rem 0 1.25rem; color: var(--text-muted); }
    .hero__tagline { max-width: 540px; font-size: 1.15rem; color: var(--text-muted); margin: 0 0 2.25rem; }
    .hero__cta { display: flex; gap: 1rem; flex-wrap: wrap; }

    .fade-up { opacity: 0; animation: fadeUp .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d); }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

    .hero__blob {
      position: absolute; border-radius: 50%; filter: blur(80px); opacity: .45;
      animation: float 14s ease-in-out infinite alternate;
    }
    .hero__blob--1 { width: 420px; height: 420px; background: var(--accent); top: -80px; right: -60px; }
    .hero__blob--2 { width: 360px; height: 360px; background: var(--accent-2); bottom: -100px; right: 25%; animation-delay: -6s; }
    @keyframes float { to { transform: translate(-60px, 40px) scale(1.1); } }

    .hero__scroll {
      position: absolute; bottom: 2rem; left: 50%; translate: -50% 0;
      width: 26px; height: 42px; border: 2px solid var(--text-muted); border-radius: 14px;
    }
    .hero__scroll span {
      position: absolute; top: 8px; left: 50%; width: 4px; height: 8px; margin-left: -2px;
      background: var(--text-muted); border-radius: 2px; animation: scrollDot 1.6s infinite;
    }
    @keyframes scrollDot { 0% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(14px); } }
  `,
})
export class Hero {
  protected readonly profile = PROFILE;
}
