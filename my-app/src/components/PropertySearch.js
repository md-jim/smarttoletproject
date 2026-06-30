import React, { useState, useEffect } from 'react';
import { FiMapPin, FiMaximize, FiHeart } from 'react-icons/fi';
import './Properties.css';

const Properties = ({ searchResults = null, isSearching = false }) => {
  const [filter, setFilter] = useState('all');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (searchResults !== null) {
      setProperties(searchResults);
      setLoading(false);
    } else {
      fetchAllProperties();
    }
  }, [searchResults]);

  const fetchAllProperties = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/properties/all');
      const data = await response.json();
      setProperties(data.properties || []);
    } catch (err) {
      console.error('Error:', err);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const getFirstImage = (imagesStr) => {
    try {
      if (!imagesStr) return null;
      const images = JSON.parse(imagesStr);
      return images[0] || null;
    } catch {
      return null;
    }
  };

  const filteredProperties = filter === 'all' 
    ? properties 
    : properties.filter(p => p.property_type === filter);

  if (loading || isSearching) {
    return (
      <section className="properties">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>{isSearching ? 'Searching...' : 'Loading properties...'}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="properties" className="properties">
      <div className="container">
        <h2 className="section-title">
          {searchResults !== null ? 'Search Results' : 'Featured Properties'}
        </h2>
        <p className="section-subtitle">
          {searchResults !== null 
            ? `Found ${properties.length} properties matching your criteria` 
            : 'Discover our hand-picked properties for you'}
        </p>
        
        <div className="filter-buttons">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            All ({properties.length})
          </button>
          <button className={`filter-btn ${filter === 'rent' ? 'active' : ''}`} onClick={() => setFilter('rent')}>
            For Rent
          </button>
          <button className={`filter-btn ${filter === 'sale' ? 'active' : ''}`} onClick={() => setFilter('sale')}>
            For Sale
          </button>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="no-properties">
            <h3>No properties found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="properties-grid">
            {filteredProperties.map(property => {
              const firstImage = getFirstImage(property.images);
              return (
                <div key={property.id} className="property-card">
                  <div className="property-image">
                    {firstImage ? <img src={firstImage} alt={property.title} /> : <div className="no-image">🏠 No Image</div>}
                    <button className="favorite-btn"><FiHeart /></button>
                  </div>
                  <div className="property-info">
                    <h3>{property.title}</h3>
                    <div className="location"><FiMapPin /> {property.area}, {property.district}</div>
                    <div className="price">৳{parseFloat(property.price).toLocaleString()} {property.property_type === 'rent' ? '/month' : ''}</div>
                    <div className="details">
                      <span>🛏️ {property.bedrooms || 0} beds</span>
                      <span>🛁 {property.bathrooms || 0} baths</span>
                      <span><FiMaximize /> {property.area_size || 0} sqft</span>
                    </div>
                    <div className="property-footer">
                      <span className={`property-type ${property.property_type}`}>
                        {property.property_type === 'rent' ? '🏠 For Rent' : '💰 For Sale'}
                      </span>
                      <button className="view-btn">View Details →</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Properties;