import React, { useState } from 'react';
import { FiMail, FiSend } from 'react-icons/fi';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-content">
          <div className="newsletter-text">
            <h2>Subscribe to Our Newsletter</h2>
            <p>Get the latest property listings and real estate tips straight to your inbox</p>
          </div>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <div className="input-wrapper">
              <FiMail className="input-icon" />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit">
              Subscribe <FiSend />
            </button>
          </form>
          {subscribed && (
            <div className="success-message">
              ✅ Thank you for subscribing!
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;