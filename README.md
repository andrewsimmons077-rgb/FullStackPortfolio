# Portfolio

Personal portfolio built with **Angular 22 + TypeScript**, deployed on **Vercel**.

## Run locally

```bash
npm install
npm start        # http://localhost:4200
npm run build    # outputs to dist/portfolio/browser
```

## Make it yours

| What                         | Where                                   |
| ---------------------------- | --------------------------------------- |
| Name, bio, links, stats      | `src/app/data/portfolio.data.ts` (`PROFILE`)  |
| Skills                       | `src/app/data/portfolio.data.ts` (`SKILLS`)   |
| Projects (live + GitHub)     | `src/app/data/portfolio.data.ts` (`PROJECTS`) |
| Project screenshots          | `public/images/…` + `image` field on a project |
| Resume                       | replace `public/resume.pdf`             |
| Colors / light & dark theme  | CSS variables at the top of `src/styles.scss` |
| Contact form backend         | `submit()` in `src/app/components/contact/contact.ts` (currently mocked) |

## Structure

```
src/app/
  components/   navbar, hero, about, skills, projects (+ card), contact, footer
  directives/   reveal.directive.ts  – scroll-in animations
  services/     theme.service.ts     – dark/light mode (saved in localStorage)
  data/         portfolio.data.ts    – all placeholder content
```

## Deploy to Vercel

Push to GitHub, then import the repo in Vercel. `vercel.json` sets the build command and
output directory (`dist/portfolio/browser`), so no extra configuration is needed.
