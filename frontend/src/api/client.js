import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000
});

async function request(promise) {
  const response = await promise;
  return response.data.data;
}

export const api = {
  getCrops: () => request(client.get('/crops')),
  createCrop: (data) => request(client.post('/crops', data)),
  getPrices: (params = {}) => request(client.get('/market-prices', { params })),
  createPrice: (data) => request(client.post('/market-prices', data)),
  getListings: (params = {}) => request(client.get('/listings', { params })),
  createListing: (data) => request(client.post('/listings', data)),
  updateListing: (id, data) => request(client.put(`/listings/${id}`, data)),
  deleteListing: (id) => request(client.delete(`/listings/${id}`)),
  getAdvisory: (district, cropId) => request(
    client.get(`/advisory/${encodeURIComponent(district)}/${cropId}`)
  )
};

export function getErrorMessage(error) {
  return error.response?.data?.error || error.message || 'Something went wrong.';
}
