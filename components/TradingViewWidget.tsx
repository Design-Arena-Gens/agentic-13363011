'use client';

import { useEffect, useRef } from 'react';

type TradingViewWidgetProps = {
  symbol: string;
  title: string;
  subtitle: string;
  timezone?: string;
  theme?: 'dark' | 'light';
};

export function TradingViewWidget({
  symbol,
  title,
  subtitle,
  timezone = 'Etc/UTC',
  theme = 'dark',
}: TradingViewWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const container = containerRef.current;

    // Clear previous widget instances before mounting a new one.
    container.innerHTML = '';

    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'tradingview-widget-container__widget';
    container.appendChild(widgetContainer);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      allow_symbol_change: true,
      autosize: true,
      backgroundColor: '#0F0F0F',
      calendar: false,
      compareSymbols: [],
      details: false,
      gridColor: 'rgba(242, 242, 242, 0.06)',
      hide_legend: false,
      hide_side_toolbar: true,
      hide_top_toolbar: false,
      hide_volume: true,
      hotlist: false,
      interval: '30',
      locale: 'en',
      save_image: true,
      style: '1',
      studies: ['STD;Bollinger_Bands'],
      symbol,
      theme,
      timezone,
      watchlist: [],
      withdateranges: false,
    });

    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, [symbol, theme, timezone]);

  return (
    <div className="widget-card">
      <div className="widget-header">
        <span className="widget-title">{title}</span>
        <span className="widget-subtitle">{subtitle}</span>
      </div>
      <div className="tradingview-widget-container" ref={containerRef} />
    </div>
  );
}
