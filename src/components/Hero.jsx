import React, { useEffect, useState } from 'react';
import './HeroStyles.css';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      {/* Background with cinematic imagery */}
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-image">
          {/* Using a placeholder for high-resolution dental clinic image */}
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80" 
            alt="Modern dental clinic with professional dentist team"
            className="hero-bg-image"
          />
        </div>
        
        {/* Floating elements for visual appeal */}
        <div className="floating-elements">
          <div className="floating-element tooth-1">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8 2 6 6 6 8C6 12 8 18 12 22C16 18 18 12 18 8C18 6 16 2 12 2Z" fill="currentColor"/>
            </svg>
          </div>
          <div className="floating-element cross-1">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="floating-element heart-1">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.84 4.61C19.5 3.28 17.38 3.28 16.04 4.61L12 8.65L7.96 4.61C6.62 3.28 4.5 3.28 3.16 4.61C1.82 5.95 1.82 8.07 3.16 9.41L12 18.25L20.84 9.41C22.18 8.07 22.18 5.95 20.84 4.61Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="container">
        <div className="hero-content">
          <div className={`hero-text ${isLoaded ? 'animate-fade-in-up' : ''}`}>
            <div className="hero-badge">
              <span className="badge-icon">⭐</span>
              Nigeria's Premier Dental Care
            </div>
            
            <h1 className="hero-title">
              <span className="title-line">Bright Smiles,</span>
              <span className="title-line gradient-text">Healthy Lives</span>
            </h1>
            
            <p className="hero-description">
              Experience world-class dental care at BJ Dental Clinic in Ogunu. 
              Our expert team combines cutting-edge technology with compassionate 
              care to give you the confident, healthy smile you deserve.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Patients</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>

            <div className="hero-buttons">
              <button 
                onClick={() => scrollToSection('appointment')}
                className="btn btn-primary hero-cta"
              >
                <span>Book Appointment</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              <button 
                onClick={() => scrollToSection('services')}
                className="btn btn-secondary hero-secondary"
              >
                <span>Our Services</span>
              </button>
            </div>

            <div className="hero-features">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>Advanced Technology</span>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                    <path d="M23 21V19C23 18.1645 22.7155 17.3581 22.2003 16.7150C21.6852 16.0719 20.9717 15.6344 20.175 15.4687" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45768C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>Expert Team</span>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>24/7 Emergency</span>
              </div>
            </div>
          </div>

          <div className={`hero-visual ${isLoaded ? 'animate-fade-in-scale' : ''}`}>
            <div className="hero-card">
              <div className="card-header">
                <div className="card-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 14C20.49 12.54 22 10.79 22 8.5C22 5.42 19.58 3 16.5 3C14.26 3 12.34 4.66 12 6.72C11.66 4.66 9.74 3 7.5 3C4.42 3 2 5.42 2 8.5C2 10.79 3.51 12.54 5 14L12 21L19 14Z" fill="currentColor"/>
                  </svg>
                </div>
                <h3>Your Smile, Our Priority</h3>
              </div>
              <div className="card-content">
                <p>We believe every patient deserves exceptional care and a beautiful, healthy smile.</p>
                <div className="card-stats">
                  <div className="mini-stat">
                    <span className="mini-number">15+</span>
                    <span className="mini-label">Services</span>
                  </div>
                  <div className="mini-stat">
                    <span className="mini-number">100%</span>
                    <span className="mini-label">Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="floating-badge">
              <span className="badge-text">Trusted in Ogunu</span>
              <div className="badge-stars">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-text">Scroll to explore</div>
        <div className="scroll-arrow">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 13L12 18L17 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;