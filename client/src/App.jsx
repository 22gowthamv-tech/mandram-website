import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="app">
        {/* The Navbar appears on all pages */}
        <Navbar />
        
        {/* The Routes determine which page to show */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coordinators" element={<div>Coordinators Page (Coming Soon)</div>} />
          <Route path="/about" element={<div>About Page (Coming Soon)</div>} />
          <Route path="/contact" element={<div>Contact Page (Coming Soon)</div>} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;