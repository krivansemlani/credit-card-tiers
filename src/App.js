import { Routes, Route } from "react-router-dom";
import Hero from "./components/Hero.jsx";
import GodTier from "./components/GodTier.jsx";
import SweetSpot from "./components/sweet-spot-tier.jsx";
import MustHaveTier from "./components/must-have-tier.jsx";

import GodTierPage from "./pages/GodTierPage.jsx";
import SweetSpotPage from "./pages/SweetSpotPage.jsx";
import MustHavePage from "./pages/MustHavePage.jsx";
import GodTierPageLearning from "./pages/GodTierPageLearning.jsx";
import SweetSpotTier from "./pages/SweetSpotPage.jsx";

export default function App() {
  return (
    <Routes>

      <Route path="/" element={
        <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-100 to-rose-200">
          <Hero />
          <GodTier />
          <SweetSpot />
          <MustHaveTier />
        </div>
      } />

      <Route path="/god-tier" element={<GodTierPage />} />
      <Route path="/sweet-spot" element={<SweetSpotTier />} />
      <Route path="/must-have" element={<MustHavePage />} />


    
    
    
    </Routes>
    
  );
}
