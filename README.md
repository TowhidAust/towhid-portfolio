# towhid-portfolio

Personal portfolio website built with Next.js (App Router), React, TypeScript, Tailwind CSS and shadcn/ui.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Set `NEXT_PUBLIC_SITE_URL` to the real domain when deploying.

## Scripts

| Command                | Purpose                        |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Start the development server   |
| `npm run build`        | Create a production build      |
| `npm start`            | Serve the production build     |
| `npm run lint`         | Run ESLint                     |
| `npm run lint:fix`     | Run ESLint and fix issues      |
| `npm run format`       | Format files with Prettier     |
| `npm run format:check` | Check formatting               |
| `npm run typecheck`    | Generate route types and check |

## UI components

Add [shadcn/ui](https://ui.shadcn.com) components with the CLI. They are copied into `src/components/ui`:

```bash
npx shadcn@latest add card
```

Theme colors, radius and fonts live in `src/app/globals.css`.

## Editing content

Content lives in `src/data`, separate from the components.

| File              | What it holds                                         |
| ----------------- | ----------------------------------------------------- |
| `profile.ts`      | Name, summary, email, photo, resume PDF, social links |
| `experience.ts`   | Jobs, dates, contributions, achievements              |
| `projects.ts`     | Project cards and case studies                        |
| `skills.ts`       | Technologies by category                              |
| `education.ts`    | Education timeline                                    |
| `achievements.ts` | Awards, certifications, milestones                    |
| `architecture.ts` | Architecture patterns and diagrams                    |

Missing content appears as a dashed `[placeholder]` in development. In production it is hidden, so run `npm run dev` to see what is left to fill in.

To write an article, add an `.mdx` file to `src/content/blog` with the same `metadata` export as the existing ones. The file name becomes the URL.

## Environment variables

All are optional for local development. See `.env.example`.

| Variable                                | Purpose                                                |
| --------------------------------------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`                  | Real domain, for canonical URLs, sitemap and sharing   |
| `RESEND_API_KEY` and `CONTACT_TO_EMAIL` | Required for the contact form to send email            |
| `CONTACT_FROM_EMAIL`                    | Sender on a domain verified in Resend                  |
| `GITHUB_TOKEN`                          | Adds the contribution calendar and pinned repositories |

## Structure

```text
src/
  app/          Routes, API route, metadata files
  components/
    layout/     Header, navigation, footer, theme
    sections/   Page sections, shared by the homepage and their own pages
    ui/         shadcn/ui components and small building blocks
    ...         Feature folders: projects, skills, terminal, blog, ...
  config/       Site metadata and navigation
  content/blog/ MDX articles
  data/         Portfolio content
  hooks/        Client hooks
  lib/          Blog, GitHub, metadata, validation helpers
  types/        Shared TypeScript types
```
