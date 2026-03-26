# Deployment and Development Process

This document describes the full development-to-deployment workflow for this project.
It is written for the current setup:

- Frontend: React + Vite
- Hosting: Firebase Hosting
- Firebase project: `harishvportfolio`
- Build output: `dist`
- SPA rewrite enabled to `/index.html`

## 1. Prerequisites

Install these tools before working on the project:

- Node.js 18+ (Node.js 20 LTS recommended)
- npm 9+ (comes with Node.js)
- Firebase CLI

Install Firebase CLI globally:

```bash
npm install -g firebase-tools
```

Verify installations:

```bash
node -v
npm -v
firebase --version
```

## 2. One-Time Project Setup

From the project root (`h:\portfolio harish`):

1. Install dependencies:

```bash
npm install
```

2. Authenticate Firebase CLI:

```bash
firebase login
```

3. Verify selected Firebase project:

```bash
firebase use
```

Expected default project: `harishvportfolio`.

You can set it explicitly if needed:

```bash
firebase use harishvportfolio
```

## 3. Development Workflow

### 3.1 Start Local Development Server

```bash
npm run dev
```

Vite starts a local dev server with fast refresh.

### 3.2 Feature Development Process

Recommended process for each change:

1. Pull latest changes from your main branch.
2. Create a feature branch.
3. Implement and test changes locally.
4. Build locally to catch production-only issues.
5. Open PR and review.
6. Merge after approval.

Example Git flow:

```bash
git checkout main
git pull
git checkout -b feature/<short-name>
# make changes
git add .
git commit -m "feat: <short description>"
git push -u origin feature/<short-name>
```

## 4. Build and Pre-Deployment Validation

Always run a production build before deploying.

```bash
npm run build
```

This generates the `dist` folder, which is what Firebase Hosting serves.

Optional local production preview:

```bash
npm run preview
```

Use this to verify behavior in production-like mode (routing, assets, performance).

## 5. Firebase Configuration Reference

Current Firebase Hosting behavior (from `firebase.json`):

- `public: "dist"` means deploy output from `dist`
- `rewrites: [{ source: "**", destination: "/index.html" }]` enables SPA routing
- ignores dotfiles and `node_modules`

This is correct for a Vite React single-page app.

## 6. Deployment Process (Production)

### 6.1 Standard Production Deployment

From project root:

```bash
npm run build
firebase deploy --only hosting
```

If deployment succeeds, Firebase prints the Hosting URL.

### 6.2 Safe Deployment Checklist

Run this checklist before every production deploy:

1. `npm install` completed and lockfile is in sync.
2. `npm run build` passes with no errors.
3. Local preview checked (`npm run preview`).
4. Correct Firebase project selected (`firebase use`).
5. Recent critical fixes merged.

## 7. Preview Channel Deployments (Recommended)

Use preview channels to validate release candidates before production.

Deploy to a temporary preview channel:

```bash
npm run build
firebase hosting:channel:deploy preview
```

Firebase returns a temporary preview URL.

Recommended release process:

1. Deploy preview channel.
2. Verify on desktop and mobile.
3. Get stakeholder approval.
4. Deploy to production with `firebase deploy --only hosting`.

## 8. Rollback and Recovery

If a bad release reaches production, use one of these options.

### 8.1 Fastest: Redeploy Last Known Good Commit

```bash
git checkout <last-good-commit-or-tag>
npm install
npm run build
firebase deploy --only hosting
```

### 8.2 Firebase Console Rollback

Firebase Hosting keeps release history. You can roll back to a previous release from the Firebase Console if needed.

## 9. Environment and Secrets Guidance

This project currently has no committed environment template file.

If you add API keys or environment-specific variables in the future:

1. Use Vite env variables prefixed with `VITE_`.
2. Keep secrets out of source control.
3. Create a `.env.example` with placeholder values.
4. Add real `.env` files to `.gitignore`.

Example:

```env
VITE_API_BASE_URL=https://api.example.com
```

## 10. Troubleshooting

### 10.1 `firebase deploy` uses wrong project

Run:

```bash
firebase use
firebase use harishvportfolio
```

### 10.2 SPA routes return 404

Ensure rewrite exists in `firebase.json`:

```json
{
  "source": "**",
  "destination": "/index.html"
}
```

### 10.3 Build succeeds locally but site looks broken after deploy

Common checks:

1. Confirm `dist` was freshly generated.
2. Verify browser cache (hard refresh).
3. Check asset paths and case-sensitive file names.
4. Redeploy after a clean build:

```bash
npm run build
firebase deploy --only hosting
```

### 10.4 Firebase CLI authentication issues

```bash
firebase logout
firebase login
```

## 11. Suggested Release Cadence

Use a consistent process for reliability:

1. Daily development on feature branches.
2. Merge into `main` after review.
3. Create a preview deployment for validation.
4. Promote to production after sign-off.
5. Tag release in Git for rollback traceability.

Example tagging:

```bash
git tag -a v1.0.0 -m "Production release v1.0.0"
git push origin v1.0.0
```

## 12. Command Quick Reference

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check active Firebase project
firebase use

# Set active Firebase project
firebase use harishvportfolio

# Deploy to production hosting
firebase deploy --only hosting

# Deploy to preview channel
firebase hosting:channel:deploy preview
```
