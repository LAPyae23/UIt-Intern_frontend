# UIT Intern Portal

A frontend web application that streamlines the internship process. It connects students with companies offering positions and gives administrators the tools to manage the platform.

**Live demo:** https://uit-intern-demo.vercel.app (runs on sample data from the `demo` branch)

## Features

- **Role-based dashboards:** separate interfaces and routes for students, companies, and administrators
- **Student hub:** browse internships, build a resume from multiple templates (including Japanese and Korean), and prepare for interviews
- **Company portal:** post internships, manage applications, and receive notifications
- **Admin controls:** manage student accounts, company profiles, and system settings
- **Localization:** English and Myanmar translations

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Radix UI and shadcn/ui, Supabase, i18next, and Vitest.

## Run locally

This app needs a running backend API. Copy `.env.example` to `.env` and fill in your own values, then run:

```bash
pnpm install
pnpm dev
```

## Project structure

| Path | Contents |
| --- | --- |
| `src/pages/` | Route components grouped by role |
| `src/components/` | Shared UI, layouts, and feature components |
| `src/contexts/` | Global state, including the role context |
| `src/locales/` | English and Myanmar translation files |
| `src/lib/` | Utilities, API integrations, and the Supabase client |

## Scripts

- `pnpm dev`: start the development server
- `pnpm build`: build for production
- `pnpm test`: run the Vitest suite
