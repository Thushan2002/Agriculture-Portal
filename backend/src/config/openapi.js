export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Agricultural Market & Crop Advisory Portal API',
    version: '1.0.0',
    description: 'REST API for crop data, market prices, harvest listings, and advisories.'
  },
  servers: [{ url: '/api/v1' }],
  tags: [
    { name: 'Crops' },
    { name: 'Market prices' },
    { name: 'Listings' },
    { name: 'Advisory' },
    { name: 'Health' }
  ],
  paths: {
    '/crops': {
      get: {
        tags: ['Crops'],
        summary: 'List supported crops and their cultivation thresholds',
        responses: { 200: { description: 'Crop list' } }
      },
      post: {
        tags: ['Crops'],
        summary: 'Add a crop to the catalog',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/CropInput' } } }
        },
        responses: { 201: { description: 'Crop created' }, 400: { description: 'Invalid crop data' } }
      }
    },
    '/market-prices': {
      get: {
        tags: ['Market prices'],
        summary: 'List wholesale prices, optionally filtered by district or cropId',
        parameters: [
          { in: 'query', name: 'district', schema: { type: 'string' } },
          { in: 'query', name: 'cropId', schema: { type: 'string' } }
        ],
        responses: { 200: { description: 'Market price list' } }
      },
      post: {
        tags: ['Market prices'],
        summary: 'Record a wholesale market price',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/MarketPriceInput' } } }
        },
        responses: { 201: { description: 'Price recorded' }, 400: { description: 'Invalid price data' } }
      }
    },
    '/listings': {
      get: {
        tags: ['Listings'],
        summary: 'Browse available harvest listings',
        parameters: [
          { in: 'query', name: 'district', schema: { type: 'string' } },
          { in: 'query', name: 'cropId', schema: { type: 'string' } }
        ],
        responses: { 200: { description: 'Available listings' } }
      },
      post: {
        tags: ['Listings'],
        summary: 'Create a harvest listing',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ListingInput' } } }
        },
        responses: { 201: { description: 'Listing created' }, 400: { description: 'Invalid listing data' } }
      }
    },
    '/listings/{id}': {
      put: {
        tags: ['Listings'],
        summary: 'Update quantity or listing status',
        parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  quantityKg: { type: 'number', minimum: 0.01 },
                  status: { type: 'string', enum: ['Available', 'Sold'] }
                },
                minProperties: 1
              }
            }
          }
        },
        responses: { 200: { description: 'Listing updated' }, 400: { description: 'Invalid update' }, 404: { description: 'Listing not found' } }
      },
      delete: {
        tags: ['Listings'],
        summary: 'Delete a harvest listing',
        parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'string' } }],
        responses: { 200: { description: 'Listing deleted' }, 404: { description: 'Listing not found' } }
      }
    },
    '/advisory/{district}/{cropId}': {
      get: {
        tags: ['Advisory'],
        summary: 'Get an aggregated weather-aware crop advisory',
        parameters: [
          { in: 'path', name: 'district', required: true, schema: { type: 'string' } },
          { in: 'path', name: 'cropId', required: true, schema: { type: 'string' } }
        ],
        responses: {
          200: { description: 'Crop, latest price, and weather advisory (weather may be temporarily unavailable)' },
          400: { description: 'Invalid crop id or unsupported district' },
          404: { description: 'Crop not found' }
        }
      }
    },
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Check API health',
        responses: {
          200: {
            description: 'API is running'
          }
        }
      }
    }
  },
  components: {
    schemas: {
      CropInput: {
        type: 'object',
        required: ['name', 'category', 'maxSafeRainfallMm', 'idealTempRange'],
        properties: {
          name: { type: 'string', example: 'Carrot' },
          category: { type: 'string', example: 'Vegetable' },
          maxSafeRainfallMm: { type: 'number', minimum: 0, example: 30 },
          idealTempRange: { type: 'string', example: '15-22 C' }
        }
      },
      MarketPriceInput: {
        type: 'object',
        required: ['cropId', 'district', 'marketCenter', 'pricePerKg'],
        properties: {
          cropId: { type: 'string' },
          district: { type: 'string', example: 'Dambulla' },
          marketCenter: { type: 'string', example: 'Dambulla Dedicated Economic Centre' },
          pricePerKg: { type: 'number', minimum: 0, example: 320 },
          recordedDate: { type: 'string', format: 'date-time' }
        }
      },
      ListingInput: {
        type: 'object',
        required: ['farmerName', 'contactPhone', 'cropId', 'quantityKg', 'askingPricePerKg', 'district'],
        properties: {
          farmerName: { type: 'string', example: 'Nimal Perera' },
          contactPhone: { type: 'string', example: '0712345678' },
          cropId: { type: 'string' },
          quantityKg: { type: 'number', minimum: 0, example: 250 },
          askingPricePerKg: { type: 'number', minimum: 0, example: 300 },
          district: { type: 'string', example: 'Matale' }
        }
      }
    }
  }
};
