import React from 'react';
import { FiSearch, FiClipboard, FiUsers, FiKey } from 'react-icons/fi';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FiSearch />,
      title: "Search Properties",
      description: "Browse through thousands of verified properties",
      step: "01"
    },
    {
      icon: <FiClipboard />,
      title: "Compare & Shortlist",
      description: "Compare properties and create your shortlist",
      step: "02"
    },
    {
      icon: <FiUsers />,
      title: "Schedule Visit",
      description: "Book a physical or virtual tour of properties",
      step: "03"
    },
    {
      icon: <FiKey />,
      title: "Move In",
      description: "Complete paperwork and get your keys",
      step: "04"
    }
  ];

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Simple 4-step process to find your dream property</p>
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.step}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < steps.length - 1 && <div className="step-line"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;