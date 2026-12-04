import { useCallback, useEffect, useMemo, useState } from 'react';
import { API_DOCS_URL, api, getErrorMessage } from './api/client.js';
import AdvisoryPage from './pages/AdvisoryPage.jsx';
import ListingsPage from './pages/ListingsPage.jsx';
import ManagePage from './pages/ManagePage.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import PricesPage from './pages/PricesPage.jsx';

// Sidebar navigation items mapped to page view identifiers.
const navigation = [
  { id: 'overview', label: 'Overview', icon: '⌂' },
  { id: 'prices', label: 'Market prices', icon: '↗' },
  { id: 'listings', label: 'Harvest listings', icon: '▤' },
  { id: 'advisory', label: 'Crop advisory', icon: '☼' },
  { id: 'manage', label: 'Manage data', icon: '⚙' }
];

/**
 * Root application shell managing shared portal state, API synchronization,
 * and client-side page navigation.
 */
function App() {
  const [activePage, setActivePage] = useState('overview');
  const [crops, setCrops] = useState([]);
  const [prices, setPrices] = useState([]);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch crops, market prices, and harvest listings in parallel.
  const refresh = useCallback(async () => {
    setError('');
    try {
      const [cropData, priceData, listingData] = await Promise.all([
        api.getCrops(), api.getPrices(), api.getListings()
      ]);
      setCrops(cropData ?? []);
      setPrices(priceData ?? []);
      setListings(listingData ?? []);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  // Load initial portal data on mount.
  useEffect(() => { refresh(); }, [refresh]);

  // Derive sorted unique districts from loaded prices and listings for filters.
  const districts = useMemo(
    () => [...new Set([...prices, ...listings].map((item) => item.district).filter(Boolean))].sort(),
    [prices, listings]
  );

  const formattedDate = useMemo(
    () => new Date().toLocaleDateString('en-LK', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
    }),
    []
  );

  const activeLabel = navigation.find((item) => item.id === activePage)?.label || 'Overview';

  // Render the active page component with shared state and refresh callback.
  function renderPage() {
    switch (activePage) {
      case 'prices': return <PricesPage prices={prices} districts={districts} />;
      case 'listings': return <ListingsPage listings={listings} crops={crops} districts={districts} refresh={refresh} />;
      case 'advisory': return <AdvisoryPage crops={crops} />;
      case 'manage': return <ManagePage crops={crops} refresh={refresh} />;
      default: return <OverviewPage crops={crops} prices={prices} listings={listings} onNavigate={setActivePage} />;
    }
  }

  return (
    <div className="app-shell">
      {/* Persistent left sidebar with branding, workspace navigation, and API status */}
      <aside className="sidebar">
        <a
          className="brand"
          href="#overview"
          aria-label="Harvest Portal Overview"
          onClick={(event) => { event.preventDefault(); setActivePage('overview'); }}
        >
          <span className="brand-mark">🌿</span>
          <span><b>Harvest</b><small>MARKET & ADVISORY</small></span>
        </a>
        <div className="nav-caption">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              aria-current={activePage === item.id ? 'page' : undefined}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>{item.label}
              {item.id === 'listings' && listings.length > 0 && <span className="nav-count">{listings.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="location-card"><span>🇱🇰</span><div><b>Sri Lanka</b><small>Regional agriculture</small></div></div>
          <small className="api-status"><i className={error ? 'offline' : loading ? 'connecting' : ''} />{error ? 'API disconnected' : loading ? 'Connecting to API' : 'API connected'}</small>
        </div>
      </aside>

      {/* Main content area with topbar breadcrumbs, error banner, active page, and footer */}
      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs"><span>Portal</span><b>/</b><strong>{activeLabel}</strong></div>
          <div className="topbar-right"><span className="date-label">{formattedDate}</span><span className="avatar">F</span></div>
        </header>
        {error && (
          <div className="connection-banner" role="alert">
            <span>Could not reach the API: {error}</span>
            <button type="button" onClick={refresh}>Retry</button>
          </div>
        )}
        {loading ? <div className="loading-state"><span className="loader" />Loading portal data…</div> : renderPage()}
        <footer className="app-footer">
          <span>Harvest Portal</span>
          <span>Built for Sri Lankan farming communities</span>
          <a href={API_DOCS_URL} target="_blank" rel="noreferrer">API documentation ↗</a>
        </footer>
      </main>
    </div>
  );
}

export default App;