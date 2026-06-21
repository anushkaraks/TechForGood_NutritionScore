# Nutrition Score Calculator

A polished, privacy-first React application that turns a day of meals into an explainable nutrition score and practical recommendations. All analysis and storage stay in the browser.

## Architecture and user flow

- **Landing:** explains the value, privacy model, and scoring approach.
- **Calculator:** captures multiple items for breakfast, lunch, dinner, and snacks with a searchable food catalog.
- **Scoring engine:** estimates protein, fiber, added sugar, and meal balance from reference servings, then computes a weighted score locally.
- **Results:** displays the overall score, four component scores, strengths, gaps, and prioritized improvements.
- **Persistence:** automatically stores the current meal plan and latest result in LocalStorage. No server, account, cookies, or database.

The overall score weights protein at 30%, fiber at 25%, added sugar at 20%, and meal balance at 25%. It is an educational wellness indicator, not a diagnosis or individualized clinical plan.

## Run locally

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run typecheck
npm run build
npm run preview
```

## Project structure

```text
src/
  App.tsx          Navigation, persistence, loading and global UX
  Calculator.tsx   Dynamic meal entry workflow
  Results.tsx      Score report and recommendations
  components.tsx   Shared layout and UI components
  data.ts          Curated food reference catalog
  scoring.ts       Rule-based analysis and recommendation engine
  storage.ts       LocalStorage adapter
  types.ts         Shared domain types
```

## Deploy for ₹0

### Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Vercel, select **Add New → Project** and import the repository.
3. Vercel detects Vite. Confirm build command `npm run build` and output directory `dist`.
4. Select **Deploy**. No environment variables are required.

The Vercel free Hobby plan is sufficient for this static application.

### Netlify

1. Push the repository to a Git provider.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Set build command to `npm run build` and publish directory to `dist`.
4. Select **Deploy site**. The included `public/_redirects` supports client-side routes.

Netlify's free plan is sufficient. Because the app has no backend or external API, ongoing infrastructure cost is ₹0 within normal free-tier limits.

## Extending the catalog

Add food profiles to `src/data.ts`. Values are per displayed reference serving. The matching engine supports aliases, so regional or familiar names can map to one food profile. For clinical use, validate reference data and scoring thresholds with a registered dietitian before deployment.
