import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-wrapper">
          
          <div className="contact-info">
            <span className="section-subtitle" style={{color: 'rgba(255,255,255,0.8)'}}>Get In Touch</span>
            <h2 className="section-title" style={{color: 'var(--color-white)', textAlign: 'left', marginBottom: '30px'}}>
              Ready for Perfect Comfort?
            </h2>
            <p className="contact-description">
              Contact Love is in the Air today for emergency repairs, free installation quotes, or to schedule your next maintenance service.
            </p>
            
            <div className="info-list">
              <div className="info-item">
                <div className="info-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h4>Call Us</h4>
                  <p>(555) 123-4567</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <h4>Email Us</h4>
                  <p>service@loveisintheairhvac.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Gilbert, Arizona & Surrounding Areas</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <h3 className="form-title">Send a Message</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input type="tel" placeholder="Phone Number" required />
                </div>
              </div>
              <div className="form-group">
                <select required>
                  <option value="" disabled selected>Service Needed</option>
                  <option value="repair">A/C Repair</option>
                  <option value="install">New Installation</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea placeholder="How can we help you?" rows="4" required></textarea>
              </div>
              <button type="submit" className="btn btn-secondary submit-btn">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
          
        </div>
      </div>
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <h3>Love is in the Air</h3>
              <p>Heating and cooling service</p>
            </div>
            <p className="copyright">
              &copy; {new Date().getFullYear()} Love is in the Air HVAC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
