import { TradingViewWidget } from '@/components/TradingViewWidget';

const widgetConfigs = [
  {
    symbol: 'OANDA:XAUUSD',
    title: 'Gold vs US Dollar',
    subtitle: 'XAUUSD · 30m · Bollinger Bands',
    timezone: 'America/Mexico_City',
  },
  {
    symbol: 'OANDA:EURUSD',
    title: 'Euro vs US Dollar',
    subtitle: 'EURUSD · 30m · Bollinger Bands',
    timezone: 'Europe/Berlin',
  },
  {
    symbol: 'BITSTAMP:BTCUSD',
    title: 'Bitcoin Spot',
    subtitle: 'BTCUSD · 30m · Bollinger Bands',
    timezone: 'America/New_York',
  },
  {
    symbol: 'OANDA:SPX500USD',
    title: 'S&P 500 Index',
    subtitle: 'SPX500 · 30m · Bollinger Bands',
    timezone: 'America/Chicago',
  },
];

export default function Page() {
  return (
    <main>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Global Markets Command Center</h1>
        <p className="dashboard-subtitle">
          Live multi-asset coverage with synchronized technical indicators across asset classes.
        </p>
      </div>
      <div className="widget-grid">
        {widgetConfigs.map((widget) => (
          <TradingViewWidget key={widget.symbol} {...widget} />
        ))}
      </div>
    </main>
  );
}
