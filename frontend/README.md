# Muhammad Farel Adhitya — Portfolio

Minimalist single-page portfolio built with React, TypeScript, and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Customize content

- `src/App.tsx`: name, biography, skill data, project data, and contact email.
- `src/styles/themes/light.css`: light theme variables.
- `src/styles/themes/dark.css`: dark theme variables.
- `src/components/SkillCard.tsx`: reusable skill card.
- `src/components/ProjectCard.tsx`: reusable project card.

Project entries currently contain clearly marked example placeholders. Replace their title, description, stack, demo URL, and source URL with your actual projects.

The contact form currently validates input and displays local success feedback, matching the behavior in the supplied old portfolio. It does not deliver messages to an email inbox or backend. Connect an API or form service to enable actual delivery.