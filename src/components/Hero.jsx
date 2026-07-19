import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <div className="hero-text animate-fade-in">
          <span className="hero-subtitle">Premium Heating & Cooling</span>
          <h1 className="hero-title">Feel the Love.<br/>Breathe the Comfort.</h1>
          <p className="hero-description">
            Gilbert's most trusted A/C company. We provide expert installation, rapid repair, and preventative maintenance to keep your home perfectly comfortable all year round.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Get a Free Quote
            </a>
            <a href="#services" className="btn btn-secondary flex-btn">
              Our Services <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
