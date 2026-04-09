import React from 'react';

export const TrustStrip: React.FC = () => {
  return (
    <div className="trust-strip">
      <div className="trust-inner">
        <div className="trust-item">
          <span className="trust-num" data-target="1200" data-suffix="+">0</span>
          <span className="trust-label">NSE & BSE Stocks</span>
        </div>
        <div className="trust-divider"></div>
        <div className="trust-item">
          <span className="trust-num" data-target="60" data-suffix="s">0</span>
          <span className="trust-label">Average Analysis Time</span>
        </div>
        <div className="trust-divider"></div>
        <div className="trust-item">
          <span className="trust-num" data-target="5" data-suffix="">0</span>
          <span className="trust-label">Risk Dimensions Scanned</span>
        </div>
        <div className="trust-divider"></div>
        <div className="trust-item">
          <span className="trust-num" data-target="100" data-suffix="%">0</span>
          <span className="trust-label">Plain-English Outputs</span>
        </div>
      </div>
    </div>
  );
};
