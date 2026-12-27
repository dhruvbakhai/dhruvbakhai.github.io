# Portfolio

The personal site of Dhruv Bakhai, full stack developer. Live at https://dhruvbakhai.github.io

Built with React, TypeScript and Vite. The moving background is a small WebGL shader, with no 3D library.

## Run it

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # makes the dist folder, ready to put on any web server
npm test         # tests the workflow rules
```

Every push to `main` is tested, built and published by GitHub Actions.

## Where things are

| Path | What it does |
| --- | --- |
| `src/content.ts` | Jobs, projects, skills and links |
| `src/sections/` | One file for each part of the page |
| `src/Silk.tsx` | The moving background of the first screen |
| `src/workflow.ts` | The rules behind the AI workflow example |
| `src/styles.css` | All styles |
