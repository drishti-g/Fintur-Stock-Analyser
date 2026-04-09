import React from 'react';
import { useFinturScripts } from '../hooks/useFinturScripts';

export const BackgroundElements: React.FC = () => {
  useFinturScripts();
  return (
    <>
      <canvas id="ambient-canvas"></canvas>
      <div className="bg-stock-graphs">
        <svg className="bg-stock-graph sg-1" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path d="M0,1000 L100,900 L200,950 L300,700 L400,800 L500,500 L600,600 L700,300 L800,400 L900,100 L1000,0" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        <svg className="bg-stock-graph sg-2" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path d="M0,1000 L150,920 L250,960 L400,600 L500,750 L650,400 L750,500 L850,200 L950,250 L1000,0" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <div id="market-particles"></div>
      <div className="cursor-glow"></div>
    </>
  );
};
