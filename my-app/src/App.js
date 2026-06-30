import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Properties from './components/Properties';
import PropertyDetails from './components/PropertyDetails';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';

function App() {
  const [searchResults, setSearchResults] = useState(null);

  const handleSearch = async (searchParams) => {
    if (!searchParams || (!searchParams.division && !searchParams.district && !searchParams.upazila && !searchParams.area)) {
      setSearchResults(null);
      return;
    }

    const queryParams = new URLSearchParams();
    if (searchParams.division) queryParams.append('division', searchParams.division);
    if (searchParams.district) queryParams.append('district', searchParams.district);
    if (searchParams.upazila) queryParams.append('upazila', searchParams.upazila);
    if (searchParams.area) queryParams.append('area', searchParams.area);
    
    const url = `http://localhost:8080/api/properties/search?${queryParams.toString()}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      setSearchResults(data.properties || []);
    } catch (error) {
      setSearchResults([]);
    }
  };

  return (
    <Router>
      <div className="app">
        <ParticleBackground />
        <Navbar />
        <Routes>
          <Route path="/" element={
            <>
              <Hero onSearch={handleSearch} />
              <Properties searchResults={searchResults} />
              <Features />
              <HowItWorks />
              <Testimonials />
              <Blog />
              <Newsletter />
            </>
          } />
          <Route path="/property/:id" element={<PropertyDetails />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;