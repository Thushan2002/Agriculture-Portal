import cors from 'cors';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { openApiDocument } from './config/openapi.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';
import advisoryRoutes from './routes/advisory.routes.js';
import cropRoutes from './routes/crop.routes.js';
import healthRoutes from './routes/health.routes.js';
import listingRoutes from './routes/listing.routes.js';
import marketPriceRoutes from './routes/market-price.routes.js';

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));
app.use('/api/v1/health', healthRoutes);
app.use('/api/v1/crops', cropRoutes);
app.use('/api/v1/market-prices', marketPriceRoutes);
app.use('/api/v1/listings', listingRoutes);
app.use('/api/v1/advisory', advisoryRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
