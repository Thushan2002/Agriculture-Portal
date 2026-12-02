# Agricultural Market & Crop Advisory Portal

A lightweight MERN application for Sri Lankan crop prices, harvest listings and weather-aware farming advisories. The React client consumes a versioned Express REST API; MongoDB stores crops, market prices and listings.

## Requirements

- Node.js 18 or later
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run locally

1. Install the workspace dependencies from the repository root:

   ```sh
   npm install
   ```

2. Copy `backend/.env.example` to `backend/.env`. Set `MONGODB_URI` to your local MongoDB URL or Atlas connection string.
3. In a terminal, initialize sample crops, market prices and harvest listings:

   ```sh
   npm run seed --workspace backend
   ```

4. Start the API and frontend in separate terminals from the project root:

   ```sh
   npm run dev:backend
   npm run dev:frontend
   ```

5. Open `http://localhost:5173`. The API listens on `http://localhost:5000`; interactive API documentation is available at `http://localhost:5000/api-docs`.

The seed command is safe to rerun: it updates the example crop catalog and adds sample prices/listings only when those collections are empty. To connect the frontend to a different API URL, set `VITE_API_URL` in `frontend/.env` (for example, `http://localhost:5000/api/v1`).

## Features

- Browse crops, crop thresholds and daily wholesale prices by district.
- Create harvest listings; buyers can browse and call farmers, while listings can be marked sold or removed.
- Add crop catalog entries and market prices from the data-management page.
- Request a three-day Open-Meteo forecast combined with crop rainfall thresholds and the latest market price.
- Explore the REST API and its JSON responses in Swagger UI.

## API

All service endpoints use the `/api/v1` prefix and JSON responses with a `success` flag and `data` or `error`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET, POST | `/api/v1/crops` | List or add crops |
| GET, POST | `/api/v1/market-prices` | List/filter or record wholesale prices |
| GET, POST | `/api/v1/listings` | Browse available listings or post a harvest |
| PUT, DELETE | `/api/v1/listings/:id` | Update quantity/status or remove a listing |
| GET | `/api/v1/advisory/:district/:cropId` | Aggregate crop, latest price and weather data |
| GET | `/api/v1/health` | Check API and database connection status |

Market prices accept a `district` and/or `cropId` query filter. Listings accept the same filters; the default response contains available listings.

## Notes

- Weather forecasts use the free Open-Meteo API and do not require an API key. The advisory supports districts/market locations configured by the service; when Open-Meteo is unreachable, the API still returns crop and price details with a weather-unavailable status.
- This academic project does not include user accounts or role-based authorization. The crop and market-data management screen is intended for demonstration.
