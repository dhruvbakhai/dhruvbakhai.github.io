# Portfolio

Dhruv Bakhai's personal site. You drive an auto-rickshaw through a small 3D Ahmedabad to find the work.

Built with React, TypeScript, Three.js (React Three Fiber) and Vite. There are no 3D model files: every
building, kite and rickshaw is drawn with code.

## Run it

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # makes the dist folder, ready to put on any web server
npm test         # tests the workflow rules
```

## Where things are

| Path | What it does |
| --- | --- |
| `src/content.ts` | The facts: stops, jobs, company projects, skills, links |
| `src/sections/` | One file for each part of the page |
| `src/scene/City.tsx` | Driving, camera and signs |
| `src/scene/blocks.ts` | Every building, as plain data |
| `src/scene/road.ts` | The road, as a bit of maths |
| `src/workflow.ts` | The rules behind the ticket simulation |
| `src/styles.css` | All styles |
