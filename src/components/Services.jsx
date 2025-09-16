import React, { useState, useEffect } from 'react';
import './Services.css';

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('services');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  const services = [
    {
      id: 1,
      title: 'Teeth Cleaning & Hygiene',
      description: 'Professional deep cleaning to maintain optimal oral health and prevent dental issues.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15 9H21L16 14L18 22L12 18L6 22L8 14L3 9H9L12 2Z" fill="currentColor"/>
        </svg>
      ),
      features: ['Deep cleaning', 'Plaque removal', 'Fluoride treatment', 'Gum health assessment'],
      duration: '45 mins',
      color: 'mint'
    },
    {
      id: 2,
      title: 'Teeth Whitening',
      description: 'Advanced whitening treatments to restore your smile\'s natural brightness and confidence.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
          <path d="M9 11H7V13H9V11ZM17 11H15V13H17V11ZM16 16H8V18H16V16Z" fill="currentColor"/>
        </svg>
      ),
      features: ['Professional whitening', 'Laser treatment', 'Custom trays', 'Long-lasting results'],
      duration: '60 mins',
      color: 'blue'
    },
    {
      id: 3,
      title: 'Orthodontics',
      description: 'Comprehensive orthodontic care including braces and aligners for perfect teeth alignment.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="8" width="4" height="8" rx="1" fill="currentColor"/>
          <rect x="10" y="6" width="4" height="12" rx="1" fill="currentColor"/>
          <rect x="17" y="8" width="4" height="8" rx="1" fill="currentColor"/>
          <path d="M5 12H10M14 12H19" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      features: ['Metal braces', 'Clear aligners', 'Retainers', 'Progress monitoring'],
      duration: '18-24 months',
      color: 'purple'
    },
    {
      id: 4,
      title: 'Dental Fillings',
      description: 'High-quality composite and amalgam fillings to restore damaged teeth structure.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L8 6V12C8 16.42 10.58 19 12 19C13.42 19 16 16.42 16 12V6L12 2Z" fill="currentColor"/>
          <circle cx="12" cy="10" r="2" fill="white"/>
        </svg>
      ),
      features: ['Composite fillings', 'Tooth-colored materials', 'Cavity treatment', 'Pain-free procedure'],
      duration: '30 mins',
      color: 'green'
    },
    {
      id: 5,
      title: 'Pediatric Dentistry',
      description: 'Specialized dental care for children in a comfortable, child-friendly environment.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="8" r="6" fill="currentColor"/>
          <path d="M8 14C9.1 14 10 14.9 10 16V18C10 19.1 10.9 20 12 20C13.1 20 14 19.1 14 18V16C14 14.9 14.9 14 16 14C17.1 14 18 14.9 18 16V18C18 20.2 16.2 22 14 22H10C7.8 22 6 20.2 6 18V16C6 14.9 6.9 14 8 14Z" fill="currentColor"/>
          <circle cx="9" cy="6" r="1" fill="white"/>
          <circle cx="15" cy="6" r="1" fill="white"/>
          <path d="M9 9C9.5 10 10.5 10.5 12 10.5C13.5 10.5 14.5 10 15 9" stroke="white" strokeWidth="1" strokeLinecap="round"/>
        </svg>
      ),
      features: ['Child-friendly approach', 'Preventive care', 'Fluoride treatments', 'Dental education'],
      duration: '30 mins',
      color: 'orange'
    },
    {
      id: 6,
      title: 'Emergency Dental Care',
      description: '24/7 emergency dental services for urgent dental problems and pain relief.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>
          <path d="M12 6V12L16 14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      features: ['24/7 availability', 'Pain management', 'Urgent repairs', 'Fast treatment'],
      duration: 'Immediate',
      color: 'red'
    }
  ];

  const colorSchemes = {
    mint: {
      bg: 'linear-gradient(135deg, #10b981, #059669)',
      light: '#d1fae5',
      accent: '#10b981'
    },
    blue: {
      bg: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
      light: '#dbeafe',
      accent: '#2563eb'
    },
    purple: {
      bg: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
      light: '#ede9fe',
      accent: '#7c3aed'
    },
    green: {
      bg: 'linear-gradient(135deg, #059669, #047857)',
      light: '#d1fae5',
      accent: '#059669'
    },
    orange: {
      bg: 'linear-gradient(135deg, #ea580c, #c2410c)',
      light: '#fed7aa',
      accent: '#ea580c'
    },
    red: {
      bg: 'linear-gradient(135deg, #dc2626, #b91c1c)',
      light: '#fecaca',
      accent: '#dc2626'
    }
  };

  return (
    <section id="services" className="services section-padding">
      <div className="container">
        <div className={`services-header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-badge">
            <span className="badge-icon">🦷</span>
            Our Services
          </div>
          <h2>Comprehensive Dental Care</h2>
          <p>
            We offer a complete range of dental services using the latest technology 
            and techniques to ensure your smile stays healthy and beautiful.
          </p>
        </div>

        <div className={`services-grid ${isVisible ? 'animate-fade-in-scale' : ''}`}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card ${activeService === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveService(index)}
              style={{
                '--service-color': colorSchemes[service.color].accent,
                '--service-bg': colorSchemes[service.color].bg,
                '--service-light': colorSchemes[service.color].light,
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="card-background"></div>
              
              <div className="card-content">
                <div className="service-icon">
                  {service.icon}
                </div>
                
                <div className="service-info">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <div className="service-features">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="feature-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="service-meta">
                  <div className="duration">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>{service.duration}</span>
                  </div>
                </div>

                <button className="service-cta">
                  <span>Book Now</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={`services-cta ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="cta-content">
            <h3>Need a consultation?</h3>
            <p>Our expert team is ready to help you achieve your perfect smile</p>
            <button className="btn btn-primary">
              Schedule Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;