# Agricultural Market & Crop Advisory Portal

A MERN-stack REST API and React client for regional crop prices, harvest listings, and weather-aware farming advisories.

## Project structure

- `backend/` — Express REST API, MongoDB connection, routes, controllers, models, and services.
- `frontend/` — React single-page application built with Vite.

## Getting started

1. Install dependencies from the project root:

   ```sh
   npm install
   ```

2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`.
3. Start the API and frontend in separate terminals:

   ```sh
   npm run dev:backend
   npm run dev:frontend
   ```

The API listens on port `5000`; its health check is at `/api/v1/health`, and API documentation will be served at `/api-docs`.

## Harvest listings API

`GET /api/v1/listings` returns harvest listings. Filter by crop, district, or both:

```text
GET /api/v1/listings?crop=Rice&district=Colombo
```

Filters match the complete crop and district values. Successful responses use
`{ "success": true, "data": [...] }`. Each listing contains `farmerName`, `crop`,
`district`, `quantity`, `unit`, `pricePerKg`, `harvestDate`, and `status` (`Available`
or `Sold`); MongoDB also maintains `createdAt` and `updatedAt`.
