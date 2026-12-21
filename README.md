# Fumbisi Community Radio (`99.7 FM`)

**The Voice of Builsa South** — Official digital media portal for Fumbisi Community Radio in the Upper East Region, Ghana. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase for community news, show schedules, presenter profiles, audio/video archives, and station administration.

---

## Features

- **Public Portal**
  - **Home (`/`)**: Hero banner, latest news, schedule preview, and video highlights.
  - **News (`/news`, `/news/[slug]`)**: Community news feed and article detail pages.
  - **Media Archives (`/videos`, `/audio`)**: Video highlights and audio/podcast archive pages.
  - **Programming (`/schedule`, `/presenters`)**: Broadcast schedule and presenter profiles.
  - **Engagement (`/advertise`, `/contact`)**: Advertising inquiries and listener contact forms backed by API routes.
- **Admin Dashboard (`/admin/*`)**
  - Accessible from the navbar **Login** button (which switches to an **Admin** button once authenticated).
  - Protected by Supabase Auth middleware (`src/middleware.ts`), redirecting unauthenticated requests to `/admin/login`.
  - Dynamically manage **Site & Footer Settings** (`/admin/settings`), **Homepage & Hero** (`/admin/homepage`), **News & Featured** (`/admin/news`), **Program Schedule** (`/admin/schedule`), **YouTube Videos** (`/admin/videos`), **Audio & Podcasts** (`/admin/audio`), **Presenters** (`/admin/presenters`), and **Messages** (`/admin/messages`).
- **Keep-Alive Automation**
  - GitHub Actions workflow (`.github/workflows/keep-supabase-alive.yml`) pings `/api/heartbeat` every 12 hours to keep the deployment and Supabase project active.

---

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router) & [React 18](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [Lucide Icons](https://lucide.dev/)
- **Backend & Auth:** [Supabase](https://supabase.com/) (`@supabase/supabase-js`, `@supabase/ssr`)
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **HTTP Client:** `axios`

---

## Getting Started

### Prerequisites

- Node.js 18+ (tested with Node 24) and `npm`
- A [Supabase](https://supabase.com/) project

### 1. Clone & Install

```bash
git clone https://github.com/Damiennsoh/fumbisi-radio.git
cd fumbisi-radio
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and populate your Supabase and station credentials:

```bash
cp .env.local.example .env.local
```

| Variable | Description | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | `https://your-project.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key | `your-anon-key` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only) | `your-service-role-key` |
| `NEXT_PUBLIC_SITE_URL` | Base URL of the deployed site | `http://localhost:3000` |
| `NEXT_PUBLIC_STATION_FREQUENCY` | Station broadcast frequency | `"99.7 FM"` |
| `NEXT_PUBLIC_STATION_NAME` | Station display name | `"Fumbisi Community Radio"` |

### 3. Initialize Supabase Database & Storage

1. Open your Supabase project's **SQL Editor**.
2. Run the contents of [`supabase/schema.sql`](supabase/schema.sql) to create all tables (`site_settings`, `news`, `programs`, `videos`, `audios`, `presenters`, `messages`), Row Level Security policies, and the `media` storage bucket.
3. Create an admin user in **Authentication → Users** in your Supabase dashboard so you can sign in via the navbar **Login** button.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint via `next lint` |

---

## Project Structure

```text
├── .github/workflows/
│   └── keep-supabase-alive.yml   # Scheduled heartbeat ping every 12 hours
├── public/icons/                 # App icons and SVG assets
├── src/
│   ├── app/
│   │   ├── (public)/             # Public pages (news, videos, audio, schedule, presenters, advertise, contact)
│   │   ├── admin/                # Auth-protected admin portal (login, dashboard, news, schedule)
│   │   ├── api/                  # Route handlers (/api/contact, /api/advertise, /api/heartbeat)
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── home/                 # Homepage sections (Hero, LatestNews, SchedulePreview, VideoHighlights)
│   │   ├── layout/               # Header, Footer, MobileNav
│   │   └── ui/                   # Reusable UI primitives (button, card, input, textarea)
│   ├── lib/
│   │   ├── supabase/             # Browser & server Supabase clients
│   │   └── utils.ts
│   └── middleware.ts             # Protects /admin/* routes via Supabase Auth
├── .env.local.example
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Deployment Notes

- Configure all environment variables from `.env.local.example` in your hosting provider (e.g., Vercel).
- Add a `SITE_URL` repository secret in GitHub Settings (`Settings → Secrets and variables → Actions`) so `.github/workflows/keep-supabase-alive.yml` can ping `${{ secrets.SITE_URL }}/api/heartbeat`.
