import { useMemo, useState } from 'react';
import { api, getErrorMessage } from '../api/client.js';
import PageIntro from '../components/PageIntro.jsx';
import { EmptyState } from './OverviewPage.jsx';

const initialForm = { farmerName: '', contactPhone: '', cropId: '', quantityKg: '', askingPricePerKg: '', district: '' };

function ListingsPage({ listings, crops, districts, refresh }) {
  const [filterDistrict, setFilterDistrict] = useState('');
  const [filterCrop, setFilterCrop] = useState('');
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const visibleListings = useMemo(() => listings.filter((listing) => (
    (!filterDistrict || listing.district.toLowerCase() === filterDistrict.toLowerCase())
    && (!filterCrop || listing.cropId?._id === filterCrop)
  )), [listings, filterDistrict, filterCrop]);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      await api.createListing({
        ...form,
        quantityKg: Number(form.quantityKg),
        askingPricePerKg: Number(form.askingPricePerKg)
      });
      setForm(initialForm);
      setMessage('Your harvest is now listed for buyers.');
      await refresh();
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function markSold(id) {
    try {
      await api.updateListing(id, { status: 'Sold' });
      await refresh();
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  }

  async function removeListing(id) {
    if (!window.confirm('Remove this harvest listing?')) return;
    try {
      await api.deleteListing(id);
      await refresh();
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  }

  return (
    <section className="page-content">
      <PageIntro eyebrow="FARM TO MARKET" title="Harvest listings" description="Browse what is ready to harvest or post your produce for interested buyers." />
      <div className="toolbar listing-toolbar">
        <label className="field compact-field">District
          <select value={filterDistrict} onChange={(event) => setFilterDistrict(event.target.value)}>
            <option value="">All districts</option>{districts.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="field compact-field">Crop
          <select value={filterCrop} onChange={(event) => setFilterCrop(event.target.value)}>
            <option value="">All crops</option>{crops.map((crop) => <option key={crop._id} value={crop._id}>{crop.name}</option>)}
          </select>
        </label>
        <span className="result-count">{visibleListings.length} available</span>
      </div>
      {message && <div className="inline-message" role="status">{message}</div>}
      <div className="listing-grid">
        {visibleListings.map((listing) => (
          <article className="listing-card" key={listing._id}>
            <div className="listing-card-top"><span className="crop-badge">{listing.cropId?.name || 'Produce'}</span><span className="availability"><i /> Available</span></div>
            <h3>{listing.quantityKg.toLocaleString()} <small>kg ready</small></h3>
            <p className="listing-price">LKR {Number(listing.askingPricePerKg).toLocaleString()} <small>/ kg</small></p>
            <div className="listing-meta"><span>📍 {listing.district}</span><span>👤 {listing.farmerName}</span></div>
            <a className="button button-outline contact-link" href={`tel:${listing.contactPhone}`}>Call {listing.contactPhone}</a>
            <div className="listing-controls">
              <button className="text-button" onClick={() => markSold(listing._id)}>Mark sold</button>
              <button className="text-button danger-text" onClick={() => removeListing(listing._id)}>Remove</button>
            </div>
          </article>
        ))}
        {!visibleListings.length && <div className="panel full-width"><EmptyState text="No harvests found. Be the first to share what's ready." /></div>}
      </div>

      <article className="panel form-panel">
        <div className="panel-heading"><div><span className="overline">SELL YOUR PRODUCE</span><h3>Create a harvest listing</h3></div></div>
        <form className="form-grid" onSubmit={submit}>
          <label className="field">Your name<input required value={form.farmerName} onChange={(event) => setForm({ ...form, farmerName: event.target.value })} placeholder="e.g. Nimal Perera" /></label>
          <label className="field">Mobile number<input required pattern="(?:\+94|0)7\d{8}" title="Use a Sri Lankan mobile number, e.g. 0712345678" value={form.contactPhone} onChange={(event) => setForm({ ...form, contactPhone: event.target.value })} placeholder="071 234 5678" /></label>
          <label className="field">Crop<select required value={form.cropId} onChange={(event) => setForm({ ...form, cropId: event.target.value })}><option value="">Choose a crop</option>{crops.map((crop) => <option value={crop._id} key={crop._id}>{crop.name}</option>)}</select></label>
          <label className="field">District<input required list="listing-districts" value={form.district} onChange={(event) => setForm({ ...form, district: event.target.value })} placeholder="e.g. Matale" /><datalist id="listing-districts">{districts.map((item) => <option key={item} value={item} />)}</datalist></label>
          <label className="field">Quantity (kg)<input required type="number" min="0.01" step="0.01" value={form.quantityKg} onChange={(event) => setForm({ ...form, quantityKg: event.target.value })} placeholder="250" /></label>
          <label className="field">Asking price (LKR / kg)<input required type="number" min="0.01" step="0.01" value={form.askingPricePerKg} onChange={(event) => setForm({ ...form, askingPricePerKg: event.target.value })} placeholder="300" /></label>
          <div className="form-actions"><button className="button button-primary" disabled={busy || !crops.length}>{busy ? 'Publishing…' : 'Publish listing'}</button></div>
        </form>
      </article>
    </section>
  );
}

export default ListingsPage;
