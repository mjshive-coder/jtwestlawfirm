# J. West Law Firm, PLLC

Static rebuild of [jwestlawfirm.com](https://www.jwestlawfirm.com) with Astro and the AstroWind template.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Cloudflare Workers Builds deploys the `jwestlawfirm` Worker from `main` with `npm run build` and `npx wrangler deploy`.
