# Shivay Safar

Cab booking site built with Next.js 16.3.8 (App Router), React 19.3, TypeScript,
Tailwind CSS, and Zustand. Requires Node.js 20.9 or newer.

## Development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Next.js uses Turbopack for development and production
builds. Development artifacts live in `.next/dev`, separate from production output.

## Production

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Use a supported Node.js runtime when deploying. `npm ci` installs the exact versions
recorded in the lockfile. Images in `public` are served directly, including the
transparent black-car PNGs.

## Navigation

`next.config.ts` enables Cache Components and Partial Prefetching, following the
[instant-navigation guide](https://nextjs.org/docs/app/guides/instant-navigation).
Internal links use `next/link` so the destination shell can be prefetched and the
browser can retain the shared layout during navigation.

The cab-selection header is independent of the search URL. A page-local Suspense
boundary shows an accessible loading state while trip-specific results become
available. Results read the current URL directly, including when navigating back
or between searches. Booking dates remain fresh; the footer year and public terms
date use a daily cache profile. Customer booking details are not cached on the server.

Instant navigation means cached/static content or its loading fallback can render
immediately with warm caches. It does not eliminate first-load network latency.

Next.js 16 removed `next lint` and the `eslint` option from Next's configuration;
the project runs ESLint directly with the matching flat configuration. See the
[Next.js 16 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16).
