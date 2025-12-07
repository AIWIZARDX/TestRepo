import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LatticeCanvas from './components/ui/LatticeCanvas';
import HomePage from './pages/HomePage';
import TechnologyPage from './pages/TechnologyPage';
import PlatformPage from './pages/PlatformPage';
import ResearchPage from './pages/ResearchPage';
import NeuralFabricPage from './pages/products/NeuralFabricPage';
import CortexPage from './pages/products/CortexPage';
import LatticeEdgePage from './pages/products/LatticeEdgePage';
import SwarmOSPage from './pages/products/SwarmOSPage';
import AccessGatewayPage from './pages/AccessGatewayPage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="relative min-h-screen font-sans">
        <LatticeCanvas />
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/platform" element={<PlatformPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/access-gateway" element={<AccessGatewayPage />} />

            {/* Product Routes */}
            <Route path="/products/neural-fabric" element={<NeuralFabricPage />} />
            <Route path="/products/cortex-1" element={<CortexPage />} />
            <Route path="/products/lattice-edge" element={<LatticeEdgePage />} />
            <Route path="/products/swarm-os" element={<SwarmOSPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;