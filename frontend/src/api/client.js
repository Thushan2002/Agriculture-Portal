import axios from 'axios';

// Create Axios instance
const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 8000
});

// Handle API responses
async function request(promise) {
  const response = await promise;
  return response.data.data;
}

// Harvest Listings API functions
export const api = {
  // Get all harvest listings
  getListings: (params = {}) =>
    request(client.get('/listings', { params })),

  // Create a new harvest listing
  createListing: (data) =>
    request(client.post('/listings', data)),

  // Update a harvest listing
  updateListing: (id, data) =>
    request(client.put(`/listings/${id}`, data)),

  // Delete a harvest listing
  deleteListing: (id) =>
    request(client.delete(`/listings/${id}`)),

  // Get crops for the listing form and crop filter
  getCrops: () =>
    request(client.get('/crops'))
};

// Display API error messages
export function getErrorMessage(error) {
  return (
    error.response?.data?.error ||
    error.message ||
    'Something went wrong.'
  );
}
