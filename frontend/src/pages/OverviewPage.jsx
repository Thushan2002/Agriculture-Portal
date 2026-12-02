import StatCard from '../components/StatCard.jsx';

function OverviewPage({ crops, prices, listings, onNavigate }) {
  const latestPrices = [...prices].slice(0, 5);
  return (
    <section className="page-content">
      <div className="welcome-panel">
        <div>
          <span className="overline">LOCAL KNOWLEDGE. BETTER HARVESTS.</span>
          <h2>Good morning, farmer <span className="welcome-emoji" aria-hidden="true">🌱</span></h2>
          <p>Make informed decisions with today's market prices, local harvests and crop advice.</p>
          <button className="button button-light" onClick={() => onNavigate('advisory')}>
            Check crop advisory <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="welcome-art" aria-hidden="true">🌾</div>
      </div>

      <div className="stat-grid">
        <StatCard label="Crops tracked" value={crops.length} note="In the local catalog" icon="🌿" />
        <StatCard label="Market prices" value={prices.length} note="Latest wholesale updates" icon="📈" />
        <StatCard label="Available harvests" value={listings.length} note="Ready to find a buyer" icon="🧺" />
        <StatCard label="Districts" value={new Set(listings.map((item) => item.district)).size} note="With active listings" icon="📍" />
      </div>

      <div className="content-grid">
        <article className="panel">
          <div className="panel-heading">
            <div><span className="overline">MARKET WATCH</span><h3>Latest crop prices</h3></div>
            <button className="text-button" onClick={() => onNavigate('prices')}>View all <span aria-hidden="true">→</span></button>
          </div>
          {latestPrices.length ? (
            <div className="table-scroll">
              <table>
                <thead><tr><th>Crop</th><th>Market center</th><th>Price / kg</th></tr></thead>
                <tbody>
                  {latestPrices.map((price) => (
                    <tr key={price._id}>
                      <td><span className="crop-cell">{price.cropId?.name || 'Crop'}</span><small>{price.district}</small></td>
                      <td>{price.marketCenter}</td>
                      <td className="price-cell">LKR {Number(price.pricePerKg).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <EmptyState text="No market prices yet. Add the first update in Manage data." />}
        </article>

        <article className="panel quick-panel">
          <div className="panel-heading"><div><span className="overline">GET STARTED</span><h3>What would you like to do?</h3></div></div>
          <button className="quick-action" onClick={() => onNavigate('listings')}><span>🧺</span><span><b>Post a harvest</b><small>Connect with local buyers</small></span><i>→</i></button>
          <button className="quick-action" onClick={() => onNavigate('advisory')}><span>🌦️</span><span><b>Check crop advice</b><small>Plan around the weather</small></span><i>→</i></button>
          <button className="quick-action" onClick={() => onNavigate('prices')}><span>📊</span><span><b>Explore market prices</b><small>Compare regional rates</small></span><i>→</i></button>
        </article>
      </div>
    </section>
  );
}

export function EmptyState({ text }) {
  return <div className="empty-state"><span aria-hidden="true">🌱</span><p>{text}</p></div>;
}

export default OverviewPage;
