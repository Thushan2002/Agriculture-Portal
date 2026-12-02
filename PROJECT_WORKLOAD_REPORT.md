# Agricultural Market & Crop Advisory Portal
## 12-Member Workload and Commit Plan

**Purpose:** Divide the implementation into 12 focused, non-overlapping contributions. Each member should stage and commit only the files assigned below. Replace “Member N” with the contributor’s name before submitting the report.

### Member 1 — API foundation and shared middleware

**Workload:** Wire the Express app, API documentation, health endpoint, and shared request/error middleware.

**Files to commit:**
- `backend/src/app.js`
- `backend/src/config/openapi.js`
- `backend/src/routes/health.routes.js`
- `backend/src/middleware/async-handler.js`
- `backend/src/middleware/error.middleware.js`
- `backend/src/middleware/validate-object-body.js`

**Suggested commit:** `Configure API foundation and shared middleware`

### Member 2 — Crop resource

**Workload:** Define crop persistence and implement crop catalog endpoints.

**Files to commit:**
- `backend/src/models/crop.model.js`
- `backend/src/controllers/crop.controller.js`
- `backend/src/routes/crop.routes.js`

**Suggested commit:** `Add crop catalog API`

### Member 3 — Market-price resource

**Workload:** Define market-price persistence and implement price listing/filtering and creation.

**Files to commit:**
- `backend/src/models/market-price.model.js`
- `backend/src/controllers/market-price.controller.js`
- `backend/src/routes/market-price.routes.js`

**Suggested commit:** `Add market price API`

### Member 4 — Harvest-listing resource

**Workload:** Define listing persistence and implement browse, create, update, and delete operations.

**Files to commit:**
- `backend/src/models/listing.model.js`
- `backend/src/controllers/listing.controller.js`
- `backend/src/routes/listing.routes.js`

**Suggested commit:** `Add harvest listing API`

### Member 5 — Weather-aware advisory service

**Workload:** Map supported locations, retrieve Open-Meteo forecasts, and aggregate weather, crop, and price information.

**Files to commit:**
- `backend/src/services/weather.service.js`
- `backend/src/controllers/advisory.controller.js`
- `backend/src/routes/advisory.routes.js`

**Suggested commit:** `Add weather-aware crop advisories`

### Member 6 — Database seed and backend scripts

**Workload:** Provide repeatable sample data and the backend seed command.

**Files to commit:**
- `backend/src/scripts/seed.js`
- `backend/package.json`

**Suggested commit:** `Add sample data seed command`

### Member 7 — Frontend API client and application shell

**Workload:** Centralize API requests and connect the application navigation and shared page state.

**Files to commit:**
- `frontend/src/api/client.js`
- `frontend/src/App.jsx`

**Suggested commit:** `Connect frontend shell to REST API`

### Member 8 — Overview dashboard

**Workload:** Present portal summary metrics, latest prices, and quick navigation actions.

**Files to commit:**
- `frontend/src/pages/OverviewPage.jsx`
- `frontend/src/components/StatCard.jsx`

**Suggested commit:** `Build agriculture overview dashboard`

### Member 9 — Market-prices interface

**Workload:** Display and filter wholesale prices, using the shared page heading component.

**Files to commit:**
- `frontend/src/pages/PricesPage.jsx`
- `frontend/src/components/PageIntro.jsx`

**Suggested commit:** `Build market prices page`

### Member 10 — Harvest-listings interface

**Workload:** Let farmers post produce, buyers filter listings and contact farmers, and users update or remove listings.

**Files to commit:**
- `frontend/src/pages/ListingsPage.jsx`

**Suggested commit:** `Build harvest listings workflow`

### Member 11 — Advisory and data-management interfaces

**Workload:** Build the weather advisory request/results page and the crop/market data entry forms.

**Files to commit:**
- `frontend/src/pages/AdvisoryPage.jsx`
- `frontend/src/pages/ManagePage.jsx`

**Suggested commit:** `Build advisory and data management pages`

### Member 12 — Styling, project setup, and documentation

**Workload:** Complete responsive styling, browser metadata, root scripts, and setup instructions.

**Files to commit:**
- `frontend/src/styles.css`
- `frontend/index.html`
- `package.json`
- `README.md`

**Suggested commit:** `Document and polish portal setup`

## Commit and integration guidance

1. Use one branch or pull request per member, and commit only that member’s assigned paths.
2. Before committing, review the staged list with `git diff --cached --name-only`.
3. Integrate the backend models and routes before testing the connected frontend workflows.
4. Run `npm run build`, then start the backend and frontend and verify the relevant workflows.
5. **Never stage or commit local `.env` files.** They can contain database credentials; use the sanitized `.env.example` template instead.

The assignments above cover the implementation files currently changed for this project. They are a proposed contribution plan, not a record of commits already made.
