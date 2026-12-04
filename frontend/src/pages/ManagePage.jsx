import { useState } from 'react';
import { api, getErrorMessage } from '../api/client.js';
import PageIntro from '../components/PageIntro.jsx';

const blankCrop = { name: '', category: '', maxSafeRainfallMm: '', idealTempRange: '' };
const blankPrice = { cropId: '', district: '', marketCenter: '', pricePerKg: '' };

function ManagePage({ crops, refresh }) {
  const [crop, setCrop] = useState(blankCrop);
  const [price, setPrice] = useState(blankPrice);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submitCrop(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setError('');
    try {
      await api.createCrop({ ...crop, maxSafeRainfallMm: Number(crop.maxSafeRainfallMm) });
      setCrop(blankCrop);
      setMessage('Crop added to the catalog.');
      await refresh();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  async function submitPrice(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setError('');
    try {
      await api.createPrice({ ...price, pricePerKg: Number(price.pricePerKg) });
      setPrice(blankPrice);
      setMessage('Market price recorded.');
      await refresh();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="page-content">
      <PageIntro eyebrow="CATALOG & MARKET DATA" title="Manage data" description="Maintain the crop reference catalog and share current wholesale market prices." />
      {message && <div className="success-message" role="status">✓ {message}</div>}
      {error && <div className="error-card compact-error" role="alert">{error}</div>}
      <div className="manage-grid">
        <article className="panel form-panel">
          <div className="panel-heading"><div><span className="overline">CROP CATALOG</span><h3>Add a supported crop</h3></div><span className="panel-icon">🌾</span></div>
          <form className="stacked-form" onSubmit={submitCrop}>
            <label className="field">Crop name<input required value={crop.name} onChange={(event) => setCrop({ ...crop, name: event.target.value })} placeholder="e.g. Carrot" /></label>
            <label className="field">Category<input required value={crop.category} onChange={(event) => setCrop({ ...crop, category: event.target.value })} placeholder="e.g. Vegetable" /></label>
            <label className="field">Maximum safe rainfall (mm)<input required type="number" min="0" step="0.1" value={crop.maxSafeRainfallMm} onChange={(event) => setCrop({ ...crop, maxSafeRainfallMm: event.target.value })} placeholder="35" /></label>
            <label className="field">Ideal temperature range<input required value={crop.idealTempRange} onChange={(event) => setCrop({ ...crop, idealTempRange: event.target.value })} placeholder="15-22 C" /></label>
            <button className="button button-primary" disabled={busy}>{busy ? 'Saving…' : 'Add crop'}</button>
          </form>
        </article>
        <article className="panel form-panel">
          <div className="panel-heading"><div><span className="overline">DAILY MARKET UPDATE</span><h3>Record a wholesale price</h3></div><span className="panel-icon">📊</span></div>
          <form className="stacked-form" onSubmit={submitPrice}>
            <label className="field">Crop<select required value={price.cropId} onChange={(event) => setPrice({ ...price, cropId: event.target.value })}><option value="">Choose a crop</option>{crops.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}</select></label>
            <label className="field">District<input required value={price.district} onChange={(event) => setPrice({ ...price, district: event.target.value })} placeholder="e.g. Dambulla" /></label>
            <label className="field">Market center<input required value={price.marketCenter} onChange={(event) => setPrice({ ...price, marketCenter: event.target.value })} placeholder="e.g. Dambulla Economic Centre" /></label>
            <label className="field">Price (LKR / kg)<input required type="number" min="0.01" step="0.01" value={price.pricePerKg} onChange={(event) => setPrice({ ...price, pricePerKg: event.target.value })} placeholder="320" /></label>
            <button className="button button-primary" disabled={busy || !crops.length}>{busy ? 'Saving…' : 'Publish price'}</button>
          </form>
        </article>
      </div>
      <div className="catalog-strip"><b>{crops.length} crops in catalog</b><span>{crops.map((item) => item.name).join(' · ') || 'Add a crop to get started'}</span></div>
    </section>
  );
}

export default ManagePage;
