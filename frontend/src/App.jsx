import { useCallback, useEffect, useState } from 'react';
import { api, getErrorMessage } from './api/client.js';
import ListingsPage from './pages/ListingsPage.jsx';

function App() {
  const [listings, setListings] = useState([]);
  const [crops, setCrops] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch harvest listings and crop data
  const refresh = useCallback(async () => {
    setError('');

    try {
      const [listingData, cropData] = await Promise.all([
        api.getListings(),
        api.getCrops()
      ]);

      setListings(
        Array.isArray(listingData) ? listingData : []
      );

      setCrops(
        Array.isArray(cropData) ? cropData : []
      );

    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setListings([]);
      setCrops([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load data when component mounts
  useEffect(() => {
    refresh();
  }, [refresh]);

  // Get available districts from listings
  useEffect(() => {
    const districtList = [
      ...new Set(
        listings
          .map((item) => item.district)
          .filter(Boolean)
      )
    ].sort();

    setDistricts(districtList);
  }, [listings]);

  return (
    <div className="listings-app">

      {error && (
        <div className="connection-banner" role="alert">
          {error}
          <button onClick={refresh}>Retry</button>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          Loading harvest listings...
        </div>
      ) : (
        <ListingsPage
          listings={listings}
          crops={crops}
          districts={districts}
          refresh={refresh}
        />
      )}

    </div>
  );
}

export default App;