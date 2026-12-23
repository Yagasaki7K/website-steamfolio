<p align="center">
   <img src="https://github.com/user-attachments/assets/762bc572-65c5-4c2c-9b85-49bbbe667f74" width="800"/>
</p>

<p align="center">
   <a href="https://www.linkedin.com/in/andersonmarlon/">
      <img alt="AndersonMarlon" src="https://img.shields.io/badge/-AndersonMarlon-1fb5f1?style=flat&logo=Linkedin&logoColor=white" />
   </a>
  <img alt="Repository size" src="https://img.shields.io/github/repo-size/Yagasaki7K/website-steamfolio?color=1fb5f1">
  <a href="https://github.com/Yagasaki7K/website-steamfolio/commits/main">
    <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/Yagasaki7K/website-steamfolio?color=1fb5f1">
  </a>
  <img alt="License" src="https://img.shields.io/badge/license-MIT-1fb5f1">
  <img alt="GitHub Pull Requests" src="https://img.shields.io/github/issues-pr/Yagasaki7K/website-steamfolio?color=1fb5f1" />
  <a href="https://twitter.com/yagasaki7k">
    <img alt="Contact me at @Yagasaki7K" src="https://img.shields.io/badge/-@Yagasaki7K-1fb5f1?style=flat&logo=X&logoColor=white" />
  </a>
</p>

<div align="center">
  <sub>Steamfolio. Built by
    <a href="https://github.com/Yagasaki7K">Anderson "Yagasaki" Marlon</a> and
    <a href="https://github.com/Yagasaki7K/website-steamfolio/graphs/contributors">
      contributors
    </a>
  </sub>
</div>

## Table of contents

- [Overview](#overview)
- [Demo](#demo)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [API integrations](#api-integrations)
- [Configuration](#configuration)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Customization guide](#customization-guide)
- [Dependency updates](#dependency-updates)
- [Contributing](#contributing)
- [License](#license)

## Overview

Steamfolio is a personal profile landing page inspired by the Steam profile UI. It renders a Steam-like profile (avatar with animated border, level, featured badge, badges, sidebar stats) and fills the dynamic parts with live data from the GitHub API and a blog RSS feed. It is built with React, Vite, TypeScript, and styled-components, and is intended as a template: fork it, change the constants in `src/App.tsx`, and it becomes your profile.

## Demo

- https://steamfolio.vercel.app/

## Features

- Steam-like profile layout: avatar with border frame, nickname, location with country flag, bio, level (computed from the birth year), and a featured badge with title and XP.
- Live GitHub stats in the sidebar: public repositories, total stars, following, and followers.
- Badges row: technology badges, a years-of-experience badge (computed from the year you started), and a contribution badge whose tier (1, 5, 10, 25, 50, 100, 250, 500, 1000+) is selected from your total GitHub contributions, using the official Steam game-collector badge artwork.
- Skeleton loading: while GitHub data is being fetched, the static profile content stays visible and only the dynamic fields (nickname, location, bio, sidebar counters, contribution badge) show shimmer placeholders, which are replaced by the real content as soon as it arrives.
- "Latest Articles" section fed by a blog RSS feed, with a static fallback list if the feed cannot be loaded.
- Dynamic seasonal themes (`src/themes.ts`): the profile switches theme by itself through the year, following the Steam seasonal calendar, with no code change or redeploy when a period turns. December and January use the Frosty Friends winter theme with day (06:00-17:59) and night (18:00-05:59) variants by the visitor's local time, avatar, frame and colors served straight from the Steam CDN; February is Cuttie, March to May and September are the Japanese default, June to August is Summer, October is Halloween and November is Fire. Each theme's dominant color feeds the `--theme` CSS variable, so the scrollbar and every accent detail change together with the theme.
- Toast notifications with Sonner.

## Tech stack

- React 19
- TypeScript
- Vite
- styled-components (single `SteamDetails` root with nested styles)
- Axios for GitHub API requests
- Sonner for toasts
- Bun (optional), npm, or Yarn for package management

## Project structure

```
src/
├── App.tsx                  # Profile content, GitHub/RSS data fetching, skeleton states
├── steamDetails.tsx         # SteamDetails styled root: layout, badges, skeleton shimmer
├── index.css                # Theme variables, font import, scrollbar
├── main.tsx                 # React entry point
└── utils/
    └── getLevelByGPQ.tsx    # Contribution badge tier by total contributions
public/                      # Avatar, borders, backgrounds, technology badge icons
.github/workflows/
└── bun-update.yaml          # Scheduled dependency updates
```

## API integrations

### GitHub API

The app uses the GitHub REST API to read the profile, the public repositories, and the total number of contributions:

- `GET https://api.github.com/users/{username}` — name, location, bio, public repositories, followers, following.
- `GET https://api.github.com/users/{username}/repos?type=public&per_page=100&page={n}` — paginated through **all** public repositories, so the total stars and the most-used language are computed over the full account, not just the first page.
- `GET https://api.github.com/search/commits?q=author:{username} is:merge` — total contributions, used to pick the contribution badge tier.

Authentication is optional. If `VITE_GITHUB_API_KEY` is set, requests send `Authorization: Bearer <token>` to raise the rate limit; if it is not set, no Authorization header is sent and the public rate limit applies.

### RSS feed

The "Latest Articles on my Blog (PT-BR)" section fetches an RSS feed and parses it in the browser with `DOMParser`, showing the 5 most recent articles. The default feed is the author's blog RSS at `https://yagasaki.vercel.app/rss.xml` (generated by the [website-yagasaki](https://github.com/Yagasaki7K/website-yagasaki) blog, served with `Access-Control-Allow-Origin: *`, so it can be consumed cross-origin). To use your own blog, replace the URL inside the `fetchArticles` function in `src/App.tsx` with your feed — it just needs to be a standard RSS 2.0 feed with `<item>`, `<title>`, `<link>`, and `<pubDate>`, served with CORS enabled. If the feed cannot be loaded, the section falls back to a static list of articles defined in `src/App.tsx`, so it never renders empty. No scheduled workflow is needed: the feed is fetched live on every page load.

## Configuration

Optionally create a `.env` file in the project root (see `.env.example`):

```
VITE_GITHUB_API_KEY=your_github_token
```

Notes:

- The token only needs read access to public data.
- Without a token, the GitHub API rate limit is much lower, which can matter during development since the app paginates through all repositories.

## Getting started

### Prerequisites

- Node.js 18+ or Bun
- Git

### Install and run

Using Bun:

```
bun install
bun run dev
```

Using npm:

```
npm install
npm run dev
```

The Vite dev server runs on `http://localhost:5173` by default.

## Available scripts

- `dev`: start the Vite development server
- `preview`: preview a production build
- `lint`: run ESLint
- `vercel`: run `tsc` and `vite build` (production build)
- `clean`: remove `node_modules` and reinstall dependencies with Bun

## Customization guide

Most of the content is configured with constants at the top of the `App` component in `src/App.tsx`:

- `userGitHub`: GitHub username used for API calls and links.
- `subnick`, `infoSubTitle`: text labels shown under the nickname and bio.
- `avatarBorder`, `fixedAvatar`: avatar image and border frame (seasonal alternatives are commented next to them, assets in `public/`).
- `flag`: country code for the location flag icon.
- `birthday`: birth year, used to compute the profile level.
- `sinceExperience`: year you started as a developer, used for the years-of-experience badge.
- `badgeTitle`, `badgeEXP`, `badgeIcon`: featured badge next to the level.
- `twitterLink`, `awardIconLink`, `perfilIconLink`: header buttons.
- Technology badges and the "Top Repositories" list are plain JSX in `src/App.tsx` — edit the icons in `public/` and the links directly.
- RSS feed URL: replace the URL inside `fetchArticles` to point to your blog, and update the static fallback list below it.

The color theme lives in CSS variables in `src/index.css` (`--theme`, `--transparent`, `--white`, `--gray`, and others), and the background image is set in `src/steamDetails.tsx`.

## Dependency updates

The `.github/workflows/bun-update.yaml` workflow runs daily at 12:00 UTC (and can be triggered manually from the Actions tab). It calls the reusable update workflow from [script-update](https://github.com/Yagasaki7K/script-update), which updates the Bun dependencies and commits the result. If you fork this template, either keep that workflow pointing to your own update routine or remove it.

## Contributing

1. Fork the repository.
2. Create a branch for your change:
    ```
    git checkout -b feature/my-change
    ```
3. Make your updates and ensure the project builds (`bun run vercel`) and lint passes.
4. Commit your work with a clear message.
5. Push your branch and open a pull request.

When opening a pull request, include a summary of what changed, screenshots for visual updates, and any relevant testing details.

## License

MIT. See `LICENCE`.
