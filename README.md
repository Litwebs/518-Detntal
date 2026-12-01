# 518 Dental

Public website for 518 Dental, Rochdale, built with React, TypeScript, Vite and Tailwind CSS.

## Development

- `npm install`
- `npm run dev`
- `npm run build`

## Checks

- `npx tsc --noEmit -p tsconfig.app.json`
- `npm test -- --run src/lib/consultationPhotos.test.ts src/lib/consultationSubmission.test.ts`
- `npm run test:routes`

## Deployment

Changes on `main` are checked, built and published by `.github/workflows/deploy.yml` using `npm run deploy`. GitHub Pages serves the site at https://518dental.co.uk/.

## Free consultation

See [consultation setup and information handling](docs/consultation.md). The configured recipient is currently `litwebs@outlook.com`. Confirm and activate the practice inbox before changing delivery.
