import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RevealDirective],
  template: `
    <section id="contact" class="section section--alt">
      <div class="container contact">
        <div appReveal>
          <h2 class="section__title"><span>04.</span> Get in touch</h2>
          <p class="contact__intro">
            Placeholder: I'm open to new opportunities and collaborations. Whether you have a question or just want
            to say hi, my inbox is open.
          </p>
          <ul class="contact__links">
            <li><a [href]="'mailto:' + profile.email">{{ profile.email }}</a></li>
            <li><a [href]="profile.github" target="_blank" rel="noopener">GitHub</a></li>
            <li><a [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a></li>
          </ul>
        </div>

        <form class="card contact__form" [formGroup]="form" (ngSubmit)="submit()" appReveal [revealDelay]="150" novalidate>
          <label>
            Name
            <input type="text" formControlName="name" placeholder="Jane Doe" autocomplete="name" />
            @if (invalid('name')) { <small>Please enter your name.</small> }
          </label>
          <label>
            Email
            <input type="email" formControlName="email" placeholder="jane@example.com" autocomplete="email" />
            @if (invalid('email')) { <small>Please enter a valid email.</small> }
          </label>
          <label>
            Message
            <textarea rows="5" formControlName="message" placeholder="Say hello..."></textarea>
            @if (invalid('message')) { <small>Message must be at least 10 characters.</small> }
          </label>

          <button type="submit" class="btn" [disabled]="status() === 'sending'">
            {{ status() === 'sending' ? 'Sending…' : 'Send message' }}
          </button>

          @if (status() === 'sent') {
            <p class="contact__status contact__status--ok">Thanks! Your message was sent (mock).</p>
          }
        </form>
      </div>
    </section>
  `,
  styles: `
    .contact { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: start; }
    .contact__intro { color: var(--text-muted); font-size: 1.075rem; }
    .contact__links { list-style: none; padding: 0; display: grid; gap: .6rem; }
    .contact__links a { color: var(--accent); text-decoration: none; font-weight: 500; }
    .contact__links a:hover { text-decoration: underline; }

    .contact__form { display: grid; gap: 1.1rem; }
    label { display: grid; gap: .4rem; font-weight: 500; font-size: .95rem; }
    input, textarea {
      font: inherit; color: var(--text); background: var(--bg); border: 1px solid var(--border);
      border-radius: .6rem; padding: .75rem .9rem; resize: vertical; transition: border-color .2s, box-shadow .2s;
    }
    input:focus, textarea:focus {
      outline: none; border-color: var(--accent);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 25%, transparent);
    }
    small { color: #e5484d; font-weight: 400; }
    .contact__status { margin: 0; font-size: .95rem; animation: pop .35s ease; }
    .contact__status--ok { color: #30a46c; }
    @keyframes pop { from { opacity: 0; transform: scale(.96); } }

    @media (max-width: 768px) { .contact { grid-template-columns: 1fr; } }
  `,
})
export class Contact {
  protected readonly profile = PROFILE;
  protected readonly status = signal<Status>('idle');

  private readonly fb = inject(FormBuilder);
  protected readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected invalid(field: 'name' | 'email' | 'message'): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || c.dirty);
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status.set('sending');
    // TODO: wire to a real endpoint (e.g. a Vercel serverless function, Formspree, or EmailJS).
    await new Promise((r) => setTimeout(r, 900));
    this.status.set('sent');
    this.form.reset();
  }
}
