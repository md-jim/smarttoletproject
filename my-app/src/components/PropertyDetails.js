import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FiMapPin, FiMaximize, FiCalendar, 
  FiUser, FiPhone, FiMail, FiHeart, FiShare2, FiArrowLeft, FiHome, FiGrid, 
  FiX, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';
import './PropertyDetails.css';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [owner, setOwner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (id) {
      fetchPropertyDetails();
    }
  }, [id]);

  const fetchPropertyDetails = async () => {
    try {
      setLoading(true);
      setError('');
      
      const url = `http://localhost:8080/api/properties/${id}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        if (response.status === 404) {
          setError('Property not found');
        } else {
          setError(`Server error: ${response.status}`);
        }
        setLoading(false);
        return;
      }
      
      const data = await response.json();
      
      if (data.property) {
        setProperty(data.property);
        setOwner(data.owner);
        
        const images = getImages(data.property.images);
        if (images.length > 0) {
          setSelectedImage(images[0]);
        }
      } else {
        setError('Property not found');
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError('Failed to load property details.');
    } finally {
      setLoading(false);
    }
  };

  const getImages = (imagesStr) => {
    try {
      if (!imagesStr) return [];
      const images = JSON.parse(imagesStr);
      return Array.isArray(images) ? images : [];
    } catch {
      return [];
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleBack = () => {
    navigate('/');
    setTimeout(() => {
      const propertiesSection = document.getElementById('properties');
      if (propertiesSection) {
        propertiesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setShowLightbox(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setShowLightbox(false);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    const images = getImages(property.images);
    setLightboxIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    const images = getImages(property.images);
    setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showLightbox) {
        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'ArrowRight') {
          nextImage();
        } else if (e.key === 'ArrowLeft') {
          prevImage();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showLightbox, nextImage, prevImage]);

  if (loading) {
    return (
      <div className="details-loading">
        <div className="spinner"></div>
        <p>Loading property details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-error">
        <h2>⚠️ {error}</h2>
        <p>Please make sure the backend server is running.</p>
        <button onClick={handleBack}>Go Back Home</button>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="details-error">
        <h2>Property not found</h2>
        <button onClick={handleBack}>Go Back Home</button>
      </div>
    );
  }

  const images = getImages(property.images);
  const hasImages = images.length > 0;

  return (
    <div className="property-details">
      <div className="container">
        <button className="back-btn" onClick={handleBack}>
          <FiArrowLeft /> Back to Properties
        </button>

        <div className="details-header">
          <h1>{property.title}</h1>
          <div className="header-actions">
            <button className="btn-favorite"><FiHeart /> Save</button>
            <button className="btn-share"><FiShare2 /> Share</button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="image-gallery">
          <div className="main-image" onClick={() => hasImages && openLightbox(0)}>
            {selectedImage ? (
              <img src={selectedImage} alt={property.title} />
            ) : (
              <div className="no-image">🏠 No Image</div>
            )}
            {hasImages && (
              <div className="image-counter">
                📸 {images.length} photos
              </div>
            )}
            <div className="property-status-badge">
              {property.status === 'approved' ? '✅ Verified' : '⏳ Pending Approval'}
            </div>
          </div>
          
          {hasImages && (
            <div className="thumbnail-grid">
              {images.map((img, index) => (
                <div 
                  key={index} 
                  className={`thumbnail ${selectedImage === img ? 'active' : ''}`}
                  onClick={() => setSelectedImage(img)}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Lightbox Modal */}
        {showLightbox && hasImages && (
          <div className="lightbox-overlay" onClick={closeLightbox}>
            {/* Close Button - Top Right */}
            <button className="lightbox-close" onClick={closeLightbox}>
              <FiX />
            </button>
            
            {/* Previous Button */}
            <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
              <FiChevronLeft />
            </button>
            
            {/* Next Button */}
            <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
              <FiChevronRight />
            </button>
            
            {/* Image */}
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img src={images[lightboxIndex]} alt={`Property ${lightboxIndex + 1}`} />
              <div className="lightbox-counter">
                {lightboxIndex + 1} / {images.length}
              </div>
            </div>
            
            {/* Close button also at bottom center */}
            <button className="lightbox-close-bottom" onClick={closeLightbox}>
              ✕ Close
            </button>
          </div>
        )}

        {/* Info Grid */}
        <div className="info-grid">
          <div className="left-column">
            <div className="price-box">
              <span className="price-label">Price</span>
              <div className="price-value">
                ৳{property.price.toLocaleString()} 
                {property.property_type === 'rent' && <span className="price-period">/month</span>}
              </div>
            </div>

            <div className="features-box">
              <h3>Key Features</h3>
              <div className="features-grid">
                <div className="feature-item">🛏️ {property.bedrooms || 0} Bedrooms</div>
                <div className="feature-item">🛁 {property.bathrooms || 0} Bathrooms</div>
                <div className="feature-item"><FiMaximize /> {property.area_size || 0} sqft</div>
                <div className="feature-item"><FiHome /> {property.category || 'N/A'}</div>
                <div className="feature-item"><FiGrid /> {property.furnished || 'Unfurnished'}</div>
                <div className="feature-item"><FiCalendar /> Listed: {formatDate(property.created_at)}</div>
              </div>
            </div>

            <div className="description-box">
              <h3>Description</h3>
              <p>{property.description}</p>
            </div>

            <div className="location-box">
              <h3>Location Details</h3>
              <div className="location-details">
                <p><strong>Division:</strong> {property.division}</p>
                <p><strong>District:</strong> {property.district}</p>
                <p><strong>Upazila/Thana:</strong> {property.upazila}</p>
                <p><strong>Area/Mohalla:</strong> {property.area}</p>
                {property.address && <p><strong>Address:</strong> {property.address}</p>}
              </div>
            </div>
          </div>

          <div className="right-column">
            <div className="contact-box">
              <h3>Contact Owner</h3>
              <div className="owner-info">
                <div className="owner-avatar"><FiUser /></div>
                <div className="owner-details">
                  <h4>{owner?.name || 'Property Owner'}</h4>
                  <p>Verified Member</p>
                </div>
              </div>

              <div className="contact-buttons">
                <button className="contact-btn phone"><FiPhone /> Call Now</button>
                <button className="contact-btn email"><FiMail /> Send Message</button>
              </div>

              <div className="owner-contact-details">
                <p><FiPhone /> {owner?.phone || 'Not provided'}</p>
                <p><FiMail /> {owner?.email || 'Not provided'}</p>
              </div>

              <div className="contact-note">
                <p>Response rate: <strong>98%</strong></p>
                <p>Usually responds within <strong>1 hour</strong></p>
              </div>
            </div>

            <div className="property-id-box">
              <p>Property ID: <strong>#{property.id}</strong></p>
              <p className="property-type-badge">
                {property.property_type === 'rent' ? '🏠 For Rent' : '💰 For Sale'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;