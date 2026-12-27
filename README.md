# Amrita Pathology

A pathology lab portal built with Next.js. The site presents lab services and profile information, and includes patient sign-in, sample collection requests and staff pages for managing patient records.

The app uses the Next.js App Router, TypeScript, Prisma with MySQL, and NextAuth credentials sign-in. The Prisma schema defines users, sample requests, reports, announcements, services and the pathologist profile.

## Run locally

You need Node.js, a MySQL database and the environment values used by the app, including `DATABASE_URL` and `NEXTAUTH_SECRET`.

```sh
npm ci
npx prisma generate
npm run dev
```

Use `npm run build` to create a production build.

## Report files

The report upload endpoint is currently disabled. Report files need private storage and server-side access checks before uploads can be enabled safely. Do not use real patient data with this repository or its public deployment until that storage and access model is in place.

## Project

- Live site: https://amrita-pathology.vercel.app
- Source: https://github.com/pankaj64700-arch/amrita-pathology
