import React from 'react';
import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { Features } from '../components/Features';
import { ExplainSections } from '../components/ExplainSections';
import { UserFlow } from '../components/UserFlow';
import { Pricing } from '../components/Pricing';
import { CTA } from '../components/CTA';

export const LandingPage: React.FC = () => {

  return (
    <>
      <Hero />
      <TrustStrip />
      <div className="middle-wrapper">
        <Features />
        <ExplainSections />
        <UserFlow />
        <Pricing />
      </div>
      <CTA />
    </>
  );
};
