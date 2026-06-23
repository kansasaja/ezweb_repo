# Vercel Deployment Notes

This project keeps the existing Sites/vinext flow and adds a Vercel-compatible Next.js build.

## Vercel build settings

- Framework preset: `Next.js`
- Install command: `npm ci`
- Build command: `npm run vercel:build`
- Output setting: leave default for Next.js

## Custom domain suggestion

- Primary domain: `www.eziweb.co.kr`
- Redirect root domain: `eziweb.co.kr` -> `https://www.eziweb.co.kr`

## Ncloud DNS after Vercel project setup

Add the records shown by Vercel in the domain setup screen.

Typical shape:

- Host: `www`
- Type: `CNAME`
- Value: the Vercel-provided target

- Host: `@`
- Type: `A` or `CNAME/ALIAS` depending on what Vercel requests and what Ncloud supports
- Value: the Vercel-provided target

Use the exact verification or routing values Vercel shows for the domain because they can differ by setup.
