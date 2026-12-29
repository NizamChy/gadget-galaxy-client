# Gadget Galaxy - Client

An electronics shop: browse phones, watches and earbuds by brand, and keep a cart.

**Live:** https://brand-shop-10-b5fbc.web.app
**Server:** [gadget-galaxy-server](https://github.com/NizamChy/gadget-galaxy-server)

React 18, TypeScript, Vite, TanStack Query, Tailwind CSS, Firebase Auth. Hosted on Firebase.

## Features

- Search, brand and type filters, and sorting. They stay in the link, so a filtered page can be shared.
- Sign up and sign in with email or Google.
- Each customer has their own cart, saved on the server.
- Admins add, edit and delete products and see the list of users.

## Run it

```bash
npm install
npm run dev   # http://localhost:5173
```

It uses the live server by default. For a local one, copy `.env.example` to `.env.local`.

## Checks

`npm run typecheck`, `npm run lint`, `npm run format:check`, `npm test`, `npm run build`
