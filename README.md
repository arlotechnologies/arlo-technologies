# Arlo Technologies

Next.js App Router source for [arlotechnologies.in](https://arlotechnologies.in): agency services,
client portfolio, products, the Arlo Journal, support, and contact.

## Run locally

Use Node.js 24 LTS (the locked dependencies require at least 22) and npm. Use the
committed `package-lock.json` for reproducible installs.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Run `npm run build` before shipping. To test that
build, start it with `npm run start`.

## Content and images

- Shared layout and components: `src/app` and `src/components`.
- Journal publishing and metadata: `src/features/blog`.
- Client work: `src/data/caseStudies.ts`. Use real project imagery and descriptions.
  Do not publish client quotes, results, or affiliations without evidence and permission.
- Editorial artwork: `public/images/arlo-editorial`. Keep old URLs intact where
  possible and use a new versioned URL for changed imagery, because these assets
  are long-cacheable. Add useful alt text for meaningful images.
- Search indexing: `src/app/sitemap.xml/route.ts`. Include canonical public URLs,
  not placeholder, sign-in, redirected, or unavailable pages.

## Release

Use a Node.js host, not a static-file export: this app uses route handlers,
cookies, forms, and authentication callbacks. Keep secrets in the host's
environment; do not commit or copy them into a build artifact.

1. Create a staging release from the exact commit in a separate directory or
   preview environment. Run `npm ci` and `npm run build` there before switching any
   live traffic. Confirm the runtime supports Node.js 24.
2. For a managed Node app, set its working directory to this repository and use
   `npm run start -- --hostname 0.0.0.0 --port 3000`. Use the port actually assigned
   by the host (3000 only if the app is configured for it). Vercel preview builds
   use the npm commands in `vercel.json`.
3. On staging, verify the sitemap, key pages and internal links, responsive
   artwork and navigation, and a controlled form/auth test against dedicated
   staging services if those features are enabled. Keep production callback
   URLs, mail and data isolated from staging.
4. Keep the previous known-good release and its host settings available before
   switching traffic. After release, verify at the public hostname, without
   changing DNS, mail, or databases just to publish website changes. Roll back
   the app to the previous release if the public checks fail.

Initial template attribution: Pixel71.
