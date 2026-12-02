import axios from 'axios';

// Shared Axios instance configured with the backend REST API base URL and timeout.
const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000
});

/**
 * Unwraps the standard `{ success, data }` API response payload.
 * @param {Promise} promise - Axios request promise.
 * @returns {Promise<any>} Resolved response data payload.
 */
async function request(promise) {
  const response = await promise;
  return response.data.data;
}

// Centralized REST API endpoints for crops, market prices, listings, and advisories.
export const api = {
  // Crops
  getCrops: () => request(client.get('/crops')),
  createCrop: (data) => request(client.post('/crops', data)),

  // Market prices
  getPrices: (params = {}) => request(client.get('/market-prices', { params })),
  createPrice: (data) => request(client.post('/market-prices', data)),

  // Harvest listings
  getListings: (params = {}) => request(client.get('/listings', { params })),
  createListing: (data) => request(client.post('/listings', data)),
  updateListing: (id, data) => request(client.put(`/listings/${id}`, data)),
  deleteListing: (id) => request(client.delete(`/listings/${id}`)),

  // Crop advisory
  getAdvisory: (district, cropId) => request(
    client.get(`/advisory/${encodeURIComponent(district)}/${cropId}`)
  )
};

/**
 * Extracts a user-friendly error message from an Axios or network error.
 * @param {Error} error - Caught error object.
 * @returns {string} Readable error message.
 */
export function getErrorMessage(error) {
  return error.response?.data?.error || error.message || 'Something went wrong.';
}
