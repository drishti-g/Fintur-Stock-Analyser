import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import "./styles.css";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { BackgroundElements } from "./components/BackgroundElements";

// Pages
import { LandingPage } from "./pages/LandingPage";
import { SignInPage } from "./pages/SignInPage";
import { PostSignInPage } from "./pages/PostSignInPage";
import { StockAnalysisPage } from "./pages/StockAnalysisPage";
import { PortfolioDoctorPage } from "./pages/PortfolioDoctorPage";
import { FinancialAdvisorPage } from "./pages/FinancialAdvisorPage";
import { BuildProfilePage } from "./pages/BuildProfilePage";
import { ProfilePage } from "./pages/ProfilePage";
import { WalletPage } from "./pages/WalletPage";

const ScrollHandler = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollHandler />
        <BackgroundElements />
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/post-signin" element={<PostSignInPage />} />
          <Route path="/build-profile" element={<BuildProfilePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/stock-analysis" element={<StockAnalysisPage />} />
          <Route path="/portfolio-doctor" element={<PortfolioDoctorPage />} />
          <Route path="/financial-advisor" element={<FinancialAdvisorPage />} />
          <Route path="/wallet" element={<WalletPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
