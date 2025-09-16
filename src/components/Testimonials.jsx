import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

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

    const section = document.getElementById('testimonials');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setActiveTestimonial((prev) => 
          prev === testimonials.length - 1 ? 0 : prev + 1
        );
      }, 5000);
      
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying]);

  const testimonials = [
    {
      id: 1,
      name: 'Mrs. Adebisi Okafor',
      age: 34,
      location: 'Ogunu, Delta State',
      service: 'Teeth Whitening',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616c9ffc84c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      quote: "Dr. Johnson and his team transformed my smile completely! The teeth whitening procedure was painless and the results exceeded my expectations. I now smile with confidence everywhere I go.",
      beforeAfter: true,
      visitDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Mr. Emeka Udoh',
      age: 28,
      location: 'Warri, Delta State',
      service: 'Orthodontics',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      quote: "I had been self-conscious about my crooked teeth for years. Dr. Okafor's orthodontic treatment gave me the perfect smile I always wanted. The staff was professional throughout the 18-month journey.",
      beforeAfter: true,
      visitDate: '2023-06-20'
    },
    {
      id: 3,
      name: 'Mrs. Grace Akpan',
      age: 42,
      location: 'Sapele, Delta State',
      service: 'Dental Cleaning',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      quote: "BJ Dental Clinic provides exceptional service! The cleaning was thorough, and they educated me on proper oral hygiene. The clinic is modern, clean, and the staff genuinely cares about their patients.",
      beforeAfter: false,
      visitDate: '2024-02-28'
    },
    {
      id: 4,
      name: 'Master David Okonkwo',
      age: 8,
      location: 'Ogunu, Delta State',
      service: 'Pediatric Dentistry',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1503066254400-c9d6bfac0830?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      quote: "I love coming to see Dr. Sarah! She makes me feel brave and my teeth are super clean now. The clinic has fun games and I got a cool toothbrush! Mommy says my teeth are the best in my class.",
      beforeAfter: false,
      visitDate: '2024-03-10',
      isChild: true
    },
    {
      id: 5,
      name: 'Mrs. Blessing Eze',
      age: 29,
      location: 'Ughelli, Delta State',
      service: 'Emergency Care',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
      quote: "I had a dental emergency on a weekend and Dr. Johnson was available immediately. He relieved my pain quickly and professionally. BJ Dental Clinic truly cares about their patients' well-being.",
      beforeAfter: false,
      visitDate: '2024-01-07'
    }
  ];

  const handleTestimonialChange = (index) => {
    setActiveTestimonial(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index}
        className={`star ${index < rating ? 'filled' : ''}`}
      >
        ★
      </span>
    ));
  };

  return (
    <section id="testimonials" className="testimonials section-padding">
      <div className="container">
        {/* Testimonials Header */}
        <div className={`testimonials-header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-badge">
            <span className="badge-icon">💬</span>
            Patient Testimonials
          </div>
          <h2>What Our Patients Say</h2>
          <p className="lead">
            Don't just take our word for it. Hear from real patients who have experienced 
            the exceptional care and life-changing results at BJ Dental Clinic.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className={`testimonial-showcase ${isVisible ? 'animate-fade-in-scale' : ''}`}>
          <div className="testimonial-main">
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="patient-image">
                  <img 
                    src={testimonials[activeTestimonial].image} 
                    alt={testimonials[activeTestimonial].name}
                  />
                  {testimonials[activeTestimonial].isChild && (
                    <div className="child-badge">👶</div>
                  )}
                </div>
                
                <div className="patient-info">
                  <h4>{testimonials[activeTestimonial].name}</h4>
                  <p className="patient-details">
                    Age {testimonials[activeTestimonial].age} • {testimonials[activeTestimonial].location}
                  </p>
                  <div className="service-badge">
                    {testimonials[activeTestimonial].service}
                  </div>
                  <div className="rating">
                    {renderStars(testimonials[activeTestimonial].rating)}
                  </div>
                </div>
              </div>
              
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <blockquote>
                  {testimonials[activeTestimonial].quote}
                </blockquote>
                <div className="testimonial-footer">
                  <span className="visit-date">
                    Visited on {formatDate(testimonials[activeTestimonial].visitDate)}
                  </span>
                  {testimonials[activeTestimonial].beforeAfter && (
                    <span className="before-after-badge">
                      ✨ Before & After Available
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Navigation */}
          <div className="testimonial-navigation">
            <div className="nav-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`nav-dot ${activeTestimonial === index ? 'active' : ''}`}
                  onClick={() => handleTestimonialChange(index)}
                  aria-label={`View testimonial ${index + 1}`}
                >
                  <span className="dot-tooltip">
                    {testimonials[index].name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
            
            <div className="nav-controls">
              <button 
                className="nav-btn prev"
                onClick={() => handleTestimonialChange(
                  activeTestimonial === 0 ? testimonials.length - 1 : activeTestimonial - 1
                )}
                aria-label="Previous testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              <button 
                className="nav-btn next"
                onClick={() => handleTestimonialChange(
                  activeTestimonial === testimonials.length - 1 ? 0 : activeTestimonial + 1
                )}
                aria-label="Next testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className={`testimonial-stats ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Patients</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9/5</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">99%</div>
            <div className="stat-label">Recommend Us</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">15+</div>
            <div className="stat-label">Years Experience</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`testimonials-cta ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <h3>Ready to Join Our Happy Patients?</h3>
          <p>Experience the same exceptional care that has made our patients smile brighter.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-lg">
              Book Your Appointment
            </button>
            <button className="btn btn-secondary btn-lg">
              Read More Reviews
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;