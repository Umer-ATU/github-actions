# Basic TypeScript Project

This repository provides a minimal TypeScript starter so you can focus on experimenting with GitHub Actions.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Build the project:
   ```bash
   npm run build
   ```
3. Execute the compiled output:
   ```bash
   npm start
   ```

## Project structure

- `src/index.ts` – sample TypeScript entry point with a simple greeting helper.
- `dist` – generated JavaScript output after running `npm run build`.
- `.github/workflows` – contains the GitHub Actions workflow file (added below).

Feel free to expand on this foundation by adding tests, linting, or additional scripts.

## Continuous integration

The workflow defined in `.github/workflows/ci.yml` triggers on pushes and pull requests that target the `main` branch. It:

1. Checks out your repository.
2. Sets up Node.js (versions 18 and 20) with dependency caching.
3. Installs dependencies with `npm install`.
4. Runs the project checks via `npm test`.

Once you push this repository to GitHub, the workflow will run automatically for every new change.
