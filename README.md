# mudimurtala.com

My personal portfolio: who I am, what I build, and how to reach me.

Built with React, TypeScript, Vite and Tailwind CSS v4. Deployed on Netlify.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Update the content

Almost every word on the site lives in `src/data/content.ts`. Edit that file to add a project,
change a number or update the timeline. Photos go in `public/images/` and the CV is `public/Muritala_Mudi_CV.pdf`.

## Build

```bash
npm run build
```

The finished site is written to `dist/`. Netlify runs this for you on every push (see `netlify.toml`).
