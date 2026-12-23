# Dayline

Dayline is a year planner with personal and shared calendars, goal tracking, and a place to save ideas.

[Try Dayline](https://jensen-huang1999.github.io/dayline/) · No sign-in required. Your plans stay in this browser.

![The full 2026 calendar in dark mode on desktop, with color-coded events, goals, and ideas](screenshots/desktop-dark.png)

<details>
<summary><strong>More screenshots</strong> · Desktop, tablet, and mobile</summary>

### Desktop · Year view in light mode

![The full 2026 calendar in light mode on desktop](screenshots/desktop-light.png)

### Tablet · Month view

<p align="center">
  <a href="screenshots/tablet-dark.png"><img src="screenshots/tablet-dark.png" alt="July 2026 on a tablet in dark mode" width="49%"></a>
  <a href="screenshots/tablet-light.png"><img src="screenshots/tablet-light.png" alt="July 2026 on a tablet in light mode" width="49%"></a>
</p>

### Mobile · Timeline

<p align="center">
  <a href="screenshots/mobile-dark.png"><img src="screenshots/mobile-dark.png" alt="Upcoming events on a phone in dark mode" width="36%"></a>
  <a href="screenshots/mobile-light.png"><img src="screenshots/mobile-light.png" alt="Upcoming events on a phone in light mode" width="36%"></a>
</p>

</details>

## Architecture

Dayline is built with React, TypeScript and Effector.

The backend runs on Node.js with Fastify and PostgreSQL.
Authentication is handled by Keycloak via OpenID Connect.
The API validates access tokens, enforces calendar permissions
and manages persistent data and attachments.

All services are orchestrated with Docker Compose.

The GitHub Pages demo runs independently in guest mode
using localStorage and IndexedDB.

## Tech stack

- **Frontend** — React, TypeScript, Effector, styled-components
- **Backend** — Node.js, Fastify, PostgreSQL
- **Authentication** — Keycloak, OpenID Connect, JWT
- **Infrastructure** — Docker Compose, GitHub Actions
- **Tooling** — Webpack, Storybook, Playwright, ESLint
