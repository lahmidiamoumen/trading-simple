import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget({ symbol }: { symbol: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (container.current) {
        // Clear previous widget
        container.current.innerHTML = '';
        
        const script = document.createElement("script");
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
        script.type = "text/javascript";
        script.async = true;
        
        script.innerHTML = `
          {
            "autosize": true,
            "symbol": "${symbol}",
            "interval": "D",
            "timezone": "Etc/UTC",
            "theme": "dark",
            "style": "1",
            "locale": "en",
            "enable_publishing": false,
            "backgroundColor": "rgba(21, 25, 33, 1)",
            "gridColor": "rgba(31, 41, 55, 1)",
            "hide_top_toolbar": false,
            "hide_legend": false,
            "save_image": false,
            "container_id": "tradingview_widget",
            "support_host": "https://www.tradingview.com"
          }`;
        container.current.appendChild(script);
    }
  }, [symbol]);

  return (
    <div className="w-full h-full min-h-[350px] rounded-lg overflow-hidden border border-gray-800 relative z-0 bg-[#151921]">
      <div className="tradingview-widget-container" ref={container} style={{ height: "100%", width: "100%" }}>
        <div className="tradingview-widget-container__widget" style={{ height: "calc(100% - 32px)", width: "100%" }}></div>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
