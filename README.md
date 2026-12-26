# mdrakibtrofder.github.io

Personal site of **Md. Rakib Trofder**, covering teaching, software engineering and background.
Built with Vite, React, TypeScript, Tailwind CSS and a few shadcn/ui components. Deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```sh
npm ci
npm run dev        # http://localhost:8080
npm run build      # production build in dist/
npm run typecheck  # TypeScript check
npm run lint
```

## Tests

Tests use [Vitest](https://vitest.dev) and [React Testing Library](https://testing-library.com/react).

```sh
npm test                  # all tests, once
npm run test:watch        # rerun affected tests while you edit
npm run test:unit         # components, sections, hooks, helpers and data
npm run test:integration  # the whole site: routes, menus, theme, sections together
npm run test:coverage     # all tests, plus a coverage report in coverage/index.html
```

To run one file, or the tests whose name matches some text:

```sh
npx vitest run src/features/projects
npx vitest run -t "filters by category"
```

- Unit tests sit next to the code they cover (`*.test.ts` or `*.test.tsx`). Integration tests are in
  `src/test/integration/`.
- Expected values come from the JSON files, so normal content updates do not break the tests.
  `src/data/data.test.ts` checks the content itself: missing images, invalid links and duplicate entries.
- [TEST_CASES.md](TEST_CASES.md) describes every test in simple words.
- Every push to `main` runs the tests first. If one fails, the site is not deployed and the live version stays up.

## Updating content

All content lives in `src/data/`. You should not need to edit components to add a course, project or role.

| What to update | File |
| --- | --- |
| Name, headline, summary, the two "tracks", research interests, contact | `src/data/profile.json` |
| Courses and counseling hours | `src/data/teaching.json` |
| Jobs and internships (`track`: `academic` or `engineering`) | `src/data/experience.json` |
| Projects | `src/data/projects.json` |
| Skills and certification links | `src/data/skills.json` |
| Student mentorship / FYP supervision | `src/data/mentorship.json` |
| Workshops | `src/data/workshops.json` |
| Education (`isMore: true` hides it behind "Show") | `src/data/education.json` |
| Professional programs | `src/data/programs.json` |
| Awards and prizes | `src/data/awards.json` |
| Your supervisors and mentors | `src/data/supervision.json` |
| Volunteer roles | `src/data/volunteer.json` |
| Blogs, YouTube, Medium, Local Guide | `src/data/content.json` |
| Certificates (images in the same folder) | `public/certificates/certificate_details.json` |

Icons in the JSON are referenced by name (for example `"icon": "database"`). The available names are in
`src/lib/icons.ts`. The "At a glance" numbers in the hero are calculated from these files automatically.

## Project structure

```
src/
├── app/            App.tsx (routes) and providers.tsx (theme, React Query)
├── pages/          HomePage, SectionRoute (/teaching etc.), NotFoundPage
├── features/       one folder per section: hero, about, experience, teaching, mentorship,
│                   workshops, projects, skills, education, programs, awards,
│                   certificates, supervision, volunteer, content, contact
├── components/
│   ├── layout/     Navigation, Footer, BackToTop, ThemeToggle
│   ├── common/     Section, Timeline, LogoBox, Tag, ShowMoreButton, ExternalLink
│   └── ui/         shadcn/ui components actually in use
├── data/           JSON content + index.ts (typed exports)
├── types/          TypeScript types for all content
├── config/site.ts  navigation groups and section ids
├── hooks/          useActiveSection, useScrollToHash
├── lib/            utils, icons, scroll, stats
└── test/           test setup, helpers and integration tests
```

Every section reads its data from `@/data`. To move a section to an API later, replace its import with a
React Query hook (React Query is already set up in `app/providers.tsx`); the component markup stays the same.

## Design

- Light theme by default with a dark mode toggle.
- Two accent colours: indigo for teaching and research (`academic`), emerald for software work (`engineering`).
  They are defined as CSS variables in `src/index.css` and as Tailwind colours in `tailwind.config.ts`.
- The navigation is grouped into: About, Teaching, Engineering, Background, Content.
- Section anchors (`/#teaching`, `/#projects`, ...) and paths (`/teaching`) are unchanged from the previous version.
