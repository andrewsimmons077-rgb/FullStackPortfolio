import { Component, inject } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, Skills, Projects, Contact, Footer],
  templateUrl: './app.html',
})
export class App {
  // Inject once at the root so the saved/system theme is applied on startup.
  private readonly theme = inject(ThemeService);
}
