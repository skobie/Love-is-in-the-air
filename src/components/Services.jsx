import React from 'react';
import { Snowflake, Sun, Wrench, ShieldCheck, ArrowRight } from 'lucide-react';
import './Services.css';

const servicesList = [
  {
    id: 1,
    title: 'A/C Cooling',
    description: 'Expert repair, installation, and tune-ups for all cooling systems. Stay cool during the hot Gilbert summers.',
    icon: <Snowflake size={40} className="service-icon cooling-icon" />
  },
  {
    id: 2,
    title: 'Heating Services',
    description: 'Reliable heating solutions for chilly desert nights. We service heat pumps and furnaces.',
    icon: <Sun size={40} className="service-icon heating-icon" />
  },
  {
    id: 3,
    title: 'Maintenance Plans',
    description: 'Preventative care to extend the life of your unit, improve efficiency, and prevent costly breakdowns.',
    icon: <Wrench size={40} className="service-icon maintenance-icon" />
  },
  {
    id: 4,
    title: 'Indoor Air Quality',
    description: 'Breathe easier with our air purification, filtration, and duct cleaning services for a healthier home.',
    icon: <ShieldCheck size={40} className="service-icon quality-icon" />
  }
];

const Services = () => {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="services-header">
          <span className="section-subtitle">What We Do</span>
          <h2 className="section-title">Comprehensive HVAC Solutions</h2>
        </div>
        
        <div className="services-grid">
          {servicesList.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <a href="#contact" className="service-link">
                Learn more <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
