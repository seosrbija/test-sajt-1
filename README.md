# Public Image — Landing page

React + Vite + Tailwind landing page scaffold for Public Image (Novi Sad).

Quick start

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Build and run production server (Railway-ready):

```bash
npm run build
npm start
```

Notes for Railway

- Railway will use `npm start` to run the app; the `start` script runs the Express server in `server/index.js` which serves the `dist` folder produced by `vite build`.
- Add environment variables as needed. For email handling, implement an email provider in `server/index.js` or use a serverless function.
