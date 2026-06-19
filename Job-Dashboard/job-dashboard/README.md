# Job Dashboard

A simple job dashboard built with Next.js and TypeScript. It displays job listings, application status, and summary cards in a compact admin-style dashboard.

## Overview

This project is a frontend prototype for a job tracking dashboard. It uses the Next.js App Router and static data from `data/jobs.json` to render:

- a dashboard view with summary statistics
- a jobs list with status groups and cards
- a sidebar layout for navigation

## Tech stack

- Next.js
- React
- TypeScript
- CSS modules
- React Bootstrap
- Bootstrap
- Bootstrap Icons

## Getting started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Project structure

- `app/` — main routes and page files
- `app/page.tsx` — homepage
- `app/applications/page.tsx` — applications page
- `components/` — reusable UI components
- `data/jobs.json` — sample job data for the dashboard
- `src/config/` — dashboard and navigation configuration

## Pages

### Dashboard page

The dashboard page is located at `app/page.tsx`. It shows summary cards and quick metrics for the overall job pipeline, using data from `data/jobs.json` to surface counts, recent activity, and status totals.

### Applications page

The applications page is located at `app/applications/page.tsx`. It displays the list of jobs and application details grouped by status, with cards that make it easy to scan progress and next steps.

## Available scripts

- `npm run dev` — start the dev server
- `npm run build` — build the app for production
- `npm run start` — start the production server after build

## Notes

- Edit pages in `app/` and layout/components in `components/`.
- Update test job data in `data/jobs.json`.
- Keep the app router file structure consistent for new routes.
- Component styles may use `react-bootstrap` components and Bootstrap Icons for UI elements.

## Future improvements

- Ability to add jobs and edit jobs
- Connect to a backend or API
- Add filtering and search for jobs
- Make the UI fully responsive for mobile
- Add tests for interactive components
