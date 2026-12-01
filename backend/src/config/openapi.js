export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Agricultural Market & Crop Advisory Portal API',
    version: '1.0.0',
    description: 'REST API for crop data, market prices, harvest listings, and advisories.'
  },
  servers: [{ url: '/api/v1' }],
  paths: {
    '/health': {
      get: {
        summary: 'Check API health',
        responses: {
          200: {
            description: 'API is running'
          }
        }
      }
    }
  }
};
