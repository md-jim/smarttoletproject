import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiMaximize, FiHeart } from 'react-icons/fi';
import './Properties.css';

const Properties = ({ searchResults = null }) => {
  const navigate = useNavigate();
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
      console.error('Fetch error:', err);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const getFirstImage = (imagesStr) => {
    if (!imagesStr) return null;
    try {
      const images = JSON.parse(imagesStr);
      return images[0] || null;
    } catch {
      return null;
    }
  };

  const handleViewDetails = (propertyId) => {
    navigate(`/property/${propertyId}`);
  };

  if (loading) {
    return (
      <section className="properties">
        <div className="container">
          <div className="loading-spinner">Loading properties...</div>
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
            ? `Found ${properties.length} property${properties.length !== 1 ? 's' : ''}` 
            : 'Discover our properties'}
        </p>

        {properties.length === 0 ? (
          <div className="no-properties">
            <h3>No properties found</h3>
            <p>Try different search criteria</p>
          </div>
        ) : (
          <div className="properties-grid">
            {properties.map(property => {
              const firstImage = getFirstImage(property.images);
              return (
                <div key={property.id} className="property-card">
                  <div className="property-image">
                    {firstImage ? (
                      <img src={firstImage} alt={property.title} />
                    ) : (
                      <div className="no-image">🏠</div>
                    )}
                    <button className="favorite-btn"><FiHeart /></button>
                  </div>
                  <div className="property-info">
                    <h3>{property.title}</h3>
                    <div className="location">
                      <FiMapPin /> {property.area}, {property.district}
                    </div>
                    <div className="price">
                      ৳{property.price} {property.property_type === 'rent' ? '/month' : ''}
                    </div>
                    <button 
                      className="view-btn" 
                      onClick={() => handleViewDetails(property.id)}
                    >
                      View Details →
                    </button>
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