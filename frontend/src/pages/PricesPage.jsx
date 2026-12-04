import { useState } from 'react';
import { EmptyState } from './OverviewPage.jsx';
import PageIntro from '../components/PageIntro.jsx';

function PricesPage({ prices, districts }) {
  const [district, setDistrict] = useState('');
  const visiblePrices = district
    ? prices.filter((price) => price.district.toLowerCase() === district.toLowerCase())
    : prices;

  return (
    <section className="page-content">
      <PageIntro eyebrow="MARKET INSIGHTS" title="Wholesale market prices" description="Compare the latest recorded wholesale rates across Sri Lankan market centers." />
      <div className="toolbar">
        <label className="field compact-field">Filter by district
          <select value={district} onChange={(event) => setDistrict(event.target.value)}>
            <option value="">All districts</option>
            {districts.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <span className="result-count">{visiblePrices.length} price updates</span>
      </div>
      {visiblePrices.length ? (
        <div className="panel table-panel table-scroll">
          <table>
            <thead><tr><th>Crop</th><th>District</th><th>Market center</th><th>Price per kg</th><th>Recorded</th></tr></thead>
            <tbody>{visiblePrices.map((price) => (
              <tr key={price._id}>
                <td><span className="crop-cell">{price.cropId?.name || 'Crop'}</span><small>{price.cropId?.category}</small></td>
                <td>{price.district}</td><td>{price.marketCenter}</td>
                <td className="price-cell">LKR {Number(price.pricePerKg).toLocaleString()}</td>
                <td>{new Date(price.recordedDate).toLocaleDateString()}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <div className="panel"><EmptyState text="No prices match this district yet." /></div>}
      <p className="data-note">Prices are shared by local market contributors and may change throughout the day.</p>
    </section>
  );
}

export default PricesPage;
