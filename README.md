<div align="center">

# Nancy Verma · Portfolio

**I build AI products for real-world problems and contribute to open source.**

[![Live site](https://img.shields.io/badge/Live_site-visit-3385ff?style=for-the-badge)](https://nancy-verma-portfolio.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-connect-0a66c2?style=for-the-badge)](https://www.linkedin.com/in/nancy-verma780/)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0f172a?logo=tailwindcss&logoColor=38bdf8)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

<a href="https://nancy-verma-portfolio.vercel.app/">
  <img src="docs/preview.webp" alt="Home screen of the portfolio" width="900" />
</a>

</div>

## Highlights

- **Living background:** a network that reacts to the cursor, plus a hand-drawn SVG system of code, API, database and git blocks.
- **Real project screenshots** that cycle on each card, with a detailed breakdown for every project.
- **GitHub data built in:** contribution graph and pull request numbers, refreshed on every build.
- **My own backend** for the contact form, which emails messages straight to me.
- **Made for everyone:** works on phones and desktops and respects reduced-motion settings.

## How the contact form works

```mermaid
flowchart LR
    A[Visitor fills the form] -->|POST JSON| B["/api/contact"]
    B --> C{Input valid?}
    C -->|No| D[Error shown on the form]
    C -->|Yes| E[Nodemailer + Gmail]
    E --> F[My inbox]
```

The route checks required fields and lengths, ignores bots that fill a hidden field, and sets the visitor as the reply address. Secrets stay on the server in environment variables.

## Run it locally

```bash
git clone https://github.com/nancy-verma780/Portfolio.git
cd Portfolio
npm install
npm run dev        # http://localhost:3000
```

To send real messages, create `.env.local` (never commit it):

```
GMAIL_USER=you@gmail.com
GMAIL_APP_PASSWORD=your-google-app-password
```

## Make it yours

| To change | Edit |
|---|---|
| Text, projects, skills, education | `src/data/profile.ts` |
| Project screenshots | `public/projects/<name>/` |
| Profile photo | `profile.photo` in `src/data/profile.ts` |
| Resume buttons | add `public/resume.pdf` |
| GitHub numbers | `npm run sync:github` |

## Structure

```
src/app/            pages, layout, styles
src/app/api/        contact form backend
src/components/     sections and UI pieces
src/data/           content and GitHub snapshot
scripts/            GitHub data sync
```

## Say hi

Open to internships, open-source collaborations and hackathon teams: **nancyverma4774@gmail.com**
