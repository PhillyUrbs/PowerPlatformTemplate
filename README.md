# Customer Onboarding

A Power Apps Code App built with React, Fluent UI v9, TanStack Query, and TypeScript.

## Development

```bash
npm install
npm run dev:local
npm run prototype:seed
npm run dev
```

## Build and Deploy

```bash
npm run build
pac code push
```

## Power Platform

| Property | Value |
|----------|-------|
| Solution | Customer Onboarding |
| Publisher Prefix | `philurb` |

| Environment | URL |
|-------------|-----|
| Dev | https://orgfd5f6bd9.crm.dynamics.com |

Connector binding is intentionally deferred until the prototype is stable. Use WizardUX step 8 or `pac code add-data-source` when you are ready for real data.
