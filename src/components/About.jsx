import React from 'react';
import { Heart, CheckCircle2 } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container about-container">
        <div className="about-image-wrapper">
          <div className="about-graphics">
            <div className="graphic-blue-pipe"></div>
            <div className="graphic-red-pipe"></div>
            <Heart className="graphic-heart" size={80} />
          </div>
          <div className="about-stats">
            <div className="stat-item">
              <h4>100%</h4>
              <p>Satisfaction</p>
            </div>
            <div className="stat-item">
              <h4>24/7</h4>
              <p>Emergency Services</p>
            </div>
          </div>
        </div>
        
        <div className="about-content">
          <span className="section-subtitle">Why Choose Us</span>
          <h2 className="section-title" style={{textAlign: 'left', marginBottom: '20px'}}>
            Love is in the Air
          </h2>
          <p className="about-description">
            Just as our logo brings hot and cold elements together to form a heart, we are dedicated to bringing perfectly balanced comfort to your home. Based in Gilbert, we treat every customer like family.
          </p>
          
          <ul className="about-features">
            <li>
              <CheckCircle2 className="feature-icon" size={24} />
              <span><strong>Licensed & Insured:</strong> Professional service you can trust.</span>
            </li>
            <li>
              <CheckCircle2 className="feature-icon" size={24} />
              <span><strong>Upfront Pricing:</strong> No hidden fees or surprises.</span>
            </li>
            <li>
              <CheckCircle2 className="feature-icon" size={24} />
              <span><strong>Local Experts:</strong> We know Gilbert's climate challenges.</span>
            </li>
          </ul>
          
          <a href="#contact" className="btn btn-secondary">Contact Our Team</a>
        </div>
      </div>
    </section>
  );
};

export default About;
