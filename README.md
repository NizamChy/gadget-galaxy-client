# Gadget Galaxy

[![CI](https://github.com/NizamChy/gadget-galaxy-client/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/gadget-galaxy-client/actions/workflows/ci.yml)

An online electronics shop where customers browse phones, watches and earbuds from six brands and keep a personal cart. Admins manage the catalogue from the same site.

**[Live site](https://gadgetgalaxy.web.app)** · **[Server repository](https://github.com/NizamChy/gadget-galaxy-server)**

![Gadget Galaxy home page](docs/screenshot.jpg)

## Features

**For customers**

- Search products, filter them by brand and type, and sort them. The choices stay in the URL, so a filtered page can be shared.
- Sign up and sign in with email or Google, and reset a forgotten password.
- Keep a cart that is saved to the account, with quantities and a running total.
- Use the site comfortably on phones and desktops.

**For admins**

- Add, edit and delete products.
- See the list of registered users.

Admin pages are hidden from other users, and the server checks every admin request as well.

## Tech stack

| Area    | Tools                                           |
| ------- | ----------------------------------------------- |
| UI      | React 18, TypeScript, Tailwind CSS, Radix UI    |
| Routing | React Router 7, with each page loaded on demand |
| Data    | TanStack Query                                  |
| Forms   | React Hook Form, Zod                            |
| Auth    | Firebase Authentication                         |
| Quality | Vitest, ESLint, Prettier                        |
| Build   | Vite                                            |
| Hosting | Firebase Hosting                                |

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/gadget-galaxy-client.git
cd gadget-galaxy-client
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed, because the site uses the live API by default.

To use a [local server](https://github.com/NizamChy/gadget-galaxy-server) instead, create `.env.local`:

```bash
VITE_API_URL=http://localhost:5000
```

## Project structure

```text
src/
├── app/         Entry point, routes and page layout
├── components/  Shared layout and UI components
├── features/    Home, products, cart, auth and users
└── lib/         API client, Firebase setup and helpers
```

## Scripts

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the development server         |
| `npm run build`        | Check types and build for production |
| `npm run preview`      | Preview the production build         |
| `npm test`             | Run the tests                        |
| `npm run lint`         | Check code with ESLint               |
| `npm run format:check` | Check formatting with Prettier       |

## Deployment

```bash
npm run build
firebase deploy --only hosting
```

GitHub Actions runs linting, formatting, type checks, tests and a build on every pull request.

## Author

**Nizam Chowdhury** · [GitHub](https://github.com/NizamChy) · [Email](mailto:nizam.chy.cs@gmail.com)
