import { useState } from 'react';
import { api, getErrorMessage } from '../api/client.js';
import PageIntro from '../components/PageIntro.jsx';

const ADVISORY_DISTRICTS = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Dambulla',
  'Galle', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Keppetipola',
  'Kurunegala', 'Matale', 'Matara', 'Nuwara Eliya', 'Peliyagoda',
  'Polonnaruwa', 'Ratnapura', 'Trincomalee'
];

function AdvisoryPage({ crops }) {
  const [district, setDistrict] = useState('Nuwara Eliya');
  const [cropId, setCropId] = useState('');
  const [advisory, setAdvisory] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setAdvisory(null);
    try {
      setAdvisory(await api.getAdvisory(district, cropId));
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="page-content">
      <PageIntro eyebrow="WEATHER-AWARE FARMING" title="Crop advisory" description="Combine cultivation thresholds, the latest wholesale rate and a three-day forecast for your area." />
      <div className="advisory-layout">
        <article className="panel advisory-form-panel">
          <div className="panel-heading"><div><span className="overline">PERSONALIZE YOUR ADVICE</span><h3>Where are you growing?</h3></div></div>
          <form onSubmit={submit}>
            <label className="field">District
              <select value={district} onChange={(event) => setDistrict(event.target.value)}>{ADVISORY_DISTRICTS.map((item) => <option key={item}>{item}</option>)}</select>
            </label>
            <label className="field">Crop
              <select required value={cropId} onChange={(event) => setCropId(event.target.value)}><option value="">Choose a crop</option>{crops.map((crop) => <option key={crop._id} value={crop._id}>{crop.name}</option>)}</select>
            </label>
            <button className="button button-primary button-wide" disabled={busy || !cropId}>{busy ? 'Checking forecast…' : 'Get my advisory'} <span aria-hidden="true">→</span></button>
          </form>
          <p className="form-hint">Weather data is provided by Open-Meteo. If the service is temporarily unavailable, crop and price details are still shown.</p>
        </article>
        <article className={`advisory-result ${advisory ? 'has-result' : ''}`}>
          {!advisory && !error && <div className="advisory-placeholder"><span aria-hidden="true">🌦️</span><h3>Your local forecast, made useful</h3><p>Select a district and crop to see rainfall guidance, temperature and local market context.</p></div>}
          {error && <div className="error-card" role="alert"><b>Couldn't load advice</b><p>{error}</p></div>}
          {advisory && (
            <>
              <div className="result-kicker"><span>🌱</span> YOUR FIELD BRIEFING</div>
              <h3>{advisory.crop.name} in {advisory.district}</h3>
              <div className="weather-metrics">
                <div><span>3-day rainfall</span><b>{advisory.externalWeather ? `${advisory.externalWeather.precipitationMm.toFixed(1)} mm` : 'Unavailable'}</b></div>
                <div><span>Highest temperature</span><b>{advisory.externalWeather ? `${advisory.externalWeather.maxTempCelsius.toFixed(1)}°C` : 'Unavailable'}</b></div>
              </div>
              {advisory.weatherStatus && <p className="weather-warning" role="status">⚠ {advisory.weatherStatus}</p>}
              <p className="advisory-message">{advisory.advisory}</p>
              <div className="crop-context">
                <span>Safe rainfall threshold <b>{advisory.crop.maxSafeRainfallMm} mm</b></span>
                <span>Ideal temperature <b>{advisory.crop.idealTempRange}</b></span>
                <span>Latest wholesale price <b>{advisory.crop.wholesalePriceLKR === null ? 'Not recorded' : `LKR ${advisory.crop.wholesalePriceLKR}/kg`}</b></span>
              </div>
            </>
          )}
        </article>
      </div>
    </section>
  );
}

export default AdvisoryPage;
