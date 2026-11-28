# Stefan's Corner Portfolio Website

This is the Github repository for me personal portfolio site. The repository only pertains to the frontend site. Content is managed in [Payload CMS](https://payloadcms.com/), whose backend lives in the companion `personal-portfolio-api` repository. Further more the project uses [Typescript](https://www.typescriptlang.org/) to ensure type safety.

The javascript libraries or libraries Used to build this site are:
- [Astro.JS](https://astro.build/)
- [React.JS](https://react.dev/)
- [Three.JS](https://threejs.org/)
- [React Three](https://github.com/pmndrs/react-three-fiber)
- [React Spring](https://www.react-spring.dev/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Headless UI](https://headlessui.com/)

Beyond Javascript frameworks/libraries the website is styled using CSS styles provided by [Tailwind CSS](https://tailwindcss.com/) (v4, configured in `src/styles/app.css`).

## Development

Requires Node.js 22.12+ and pnpm. The Font Awesome Pro token goes in `.npmrc`.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

The site reads content from the Payload REST API at `PUBLIC_PAYLOAD_URL`:
- `.env.development` sets it to `http://localhost:3001`. Start the API from `personal-portfolio-api` with `pnpm dev`.
- Production builds default to `https://api.stefanscorner.dev`.

After changing the CMS schema, run `pnpm types:sync` to copy the generated Payload types into `src/data/types/payload-types.ts`.

**Code map:**
- `src/data/payload.ts`: REST client (`cmsFetch`) and media URL helpers
- `src/data/*.ts`: per-page queries
- `src/components/richText/`: renders Payload's Lexical rich text with the site's styling

## Deployment

```bash
docker build -f .docker/Dockerfile -t docker.5f03.net/stefanscorner:latest .
```

- `.env` must exist when you build: Astro inlines `AKISMET_*` and `GMAIL_*` into the build.
- Override the API URL with `--build-arg PUBLIC_PAYLOAD_URL=...`.
- Old Directus URLs `/blog/<uuid>` and `/projects/<uuid>` redirect (301) to the new slug URLs.

## 👀 Want to learn more?

Feel free to check [the official Astro](https://docs.astro.build) or jump onto the [Astro Discord server](https://astro.build/chat).
Also feel free to check out [Payload](https://payloadcms.com/docs).
