import React from 'react';
import { FiShield, FiUsers, FiTrendingUp, FiHeadphones, FiAward, FiClock } from 'react-icons/fi';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <FiShield />,
      title: "Verified Properties",
      description: "All properties are verified for authenticity and legal compliance"
    },
    {
      icon: <FiUsers />,
      title: "Trusted Partners",
      description: "Work with verified agents and property owners"
    },
    {
      icon: <FiTrendingUp />,
      title: "Best Market Prices",
      description: "Get the best deals with our price comparison tools"
    },
    {
      icon: <FiHeadphones />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your needs"
    },
    {
      icon: <FiAward />,
      title: "Award Winning",
      description: "Recognized as best property platform 2024"
    },
    {
      icon: <FiClock />,
      title: "Fast Processing",
      description: "Quick and efficient property buying process"
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title">Why Choose Us?</h2>
        <p className="section-subtitle">We provide the best service in the industry</p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;