# EPICS Plant Intelligence

EPICS is an educational medicinal-plant knowledge platform for local plant profiles, traditional knowledge, and conservation.

## What is implemented

- Search and browse 120 distinct plant profiles, with local PDF guides where available and in-site educational guides for the rest.
- Each of the 112 added profiles has a five-slide in-site guide covering identity, habitat, documented plant parts, every mapped symptom topic, photo attribution, and safety/evidence limits. The original 8 PDF guides remain unchanged.
- Symptom-to-plant browsing ranked by symptom overlap; age only prioritizes an educational theme, while gender does not affect matching.
- All 112 added plant profiles now have attributed Wikimedia Commons photographs matched by scientific/common name or verified taxonomic synonym; the 8 original profiles retain their existing images. Credits link to each photo's source and license. Generated illustrations are only fallbacks when no matched photo is available or a photo fails to load, and are not identification photographs.
- Symptom tags are preliminary browsing aids; no treatment effectiveness is claimed.
- Evidence, safety, and preparation context at the plant-profile level.
- Accessible motion, keyboard focus states, mobile layouts, and reduced-motion support.
- An image-analysis workspace with browser-side image checks, upload protection, capability awareness, and transparent model-result presentation.
- Express API with security headers, strict upload validation, rate limiting, structured errors, health reporting, and database-ready authentication endpoints.
- PostgreSQL schema plus product-intelligence migration for sources, evidence, compounds, model registry, analysis jobs, and audit events.

## Honest model behaviour

The UI does not invent classifications, confidence scores, disease predictions, or recommendations. The image-analysis button stays unavailable until a validated model endpoint is configured. When enabled, the model must return a label, numeric confidence in the `0..1` range, model version, visible features, and an explanation. See `docs/model-contract.md`.

## Local development

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env` and fill only the integrations you intend to enable.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

Useful checks:

```bash
npm run check
npm test
```

## Database and authentication

1. Provision a PostgreSQL database.
2. Apply `db/schema.sql`.
3. Apply `db/002_product_intelligence.sql`.
4. Set `DATABASE_URL` and a cryptographically random `JWT_SECRET` of at least 32 characters.
5. Use HTTPS in production. Never commit `.env`.

Authentication remains disabled unless both database and JWT configuration are available. Password recovery intentionally remains unavailable until a real transactional email provider and signed reset-token workflow are configured.

## Analysis model integration

Set `MODEL_API_URL` and optional `MODEL_API_TOKEN` only after you deploy a validated model service. The API sends the uploaded image to the configured service only after file-type and signature validation. The model endpoint must follow `docs/model-contract.md`.

## Deployment

Run the Node server rather than opening `index.html` from disk. The server handles static content, API routes, security headers, and local guide routing. Configure a reverse proxy/load balancer for HTTPS, set the exact `APP_ORIGIN`, run migrations during deployment, and attach structured logs/monitoring before public launch.
