# UIT Intern Portal - Frontend

A modern frontend web application designed to streamline the internship process. This platform connects students seeking internships with companies offering positions, while providing administrators with the tools needed to manage the ecosystem.

## 🌟 Features

* **Role-Based Dashboards:** Dedicated interfaces and routing for Students, Companies, and Administrators.
* **Student Hub:** Features include browsing internships, a multi-language resume builder (including Professional, Creative, Japanese, and Korean templates), and interview preparation tools.
* **Company Portal:** Allows companies to post internship opportunities, manage applications, and receive notifications.
* **Admin Controls:** Tools for managing student accounts, company profiles, and overall system settings.
* **Localization (i18n):** Built-in multi-language support, currently featuring English (`en.json`) and Myanmar (`my.json`) translations.
* **Modern UI:** Built with Tailwind CSS and pre-built UI components (like Radix/shadcn) for a sleek, responsive, and accessible user experience.

## 💻 Tech Stack

* **Framework:** [React](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)[cite: 2]
* **Build Tool:** [Vite](https://vitejs.dev/)[cite: 2]
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) & PostCSS
* **Backend Integration:** [Supabase](https://supabase.com/) (Client configured in `src/lib/supabase.ts`)
* **Testing:** [Vitest](https://vitest.dev/)[cite: 2]
* **Deployment Setup:** Configured for [Vercel](https://vercel.com/) (`vercel.json`)[cite: 2]

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js and a package manager installed. The project includes a `pnpm-lock.yaml`, so `pnpm` is recommended[cite: 2].

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd UIt-Intern_frontend-main

📂 Folder Structure Highlights
src/pages/: Contains the main route components grouped by role (admin, company, student)[cite: 2].

src/components/: Reusable UI components, layouts, and specialized feature components (e.g., resume, ui)[cite: 2].

src/contexts/: React context providers (e.g., RoleContext.tsx) for global state management[cite: 2].

src/locales/: JSON files for internationalization (en.json, my.json)[cite: 2].

src/lib/: Utility functions, API integrations, and Supabase client setup[cite: 2].

🛠️ Scripts
pnpm run dev: Starts the local Vite development server[cite: 2].

pnpm run build: Compiles the TypeScript code and builds the production bundle[cite: 2].

pnpm run test: Runs the Vitest test suite[cite: 2].


Let me know if you would like me to explain any part of this setup in Burmese, or if you need to add anything specific to it!
