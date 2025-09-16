import React, { useState, useEffect } from 'react';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTeamMember, setActiveTeamMember] = useState(0);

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

    const section = document.getElementById('about');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Benjamin Johnson',
      title: 'Lead Dentist & Founder',
      specialization: 'General Dentistry, Cosmetic Procedures',
      experience: '15+ Years',
      education: 'DDS, University of Lagos',
      certifications: ['Nigerian Dental Association', 'Cosmetic Dentistry Certificate', 'Implant Specialist'],
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      bio: 'Dr. Johnson founded BJ Dental Clinic with a vision to provide world-class dental care to the Ogunu community. His expertise spans general dentistry and advanced cosmetic procedures.',
      achievements: ['500+ Successful Procedures', 'Excellence Award 2023', 'Community Health Champion']
    },
    {
      id: 2,
      name: 'Dr. Sarah Adebayo',
      title: 'Pediatric Dentist',
      specialization: 'Children\'s Dentistry, Preventive Care',
      experience: '10+ Years',
      education: 'DDS, University of Ibadan',
      certifications: ['Pediatric Dentistry Specialist', 'Child Psychology Certificate'],
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      bio: 'Dr. Adebayo specializes in making dental visits comfortable and fun for children. Her gentle approach has helped hundreds of young patients develop healthy dental habits.',
      achievements: ['200+ Happy Young Patients', 'Child-Friendly Practice Award', 'Preventive Care Specialist']
    },
    {
      id: 3,
      name: 'Dr. Michael Okafor',
      title: 'Orthodontist',
      specialization: 'Braces, Teeth Alignment, Invisalign',
      experience: '12+ Years',
      education: 'DDS, University of Nigeria',
      certifications: ['Orthodontics Specialist', 'Invisalign Certified Provider'],
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      bio: 'Dr. Okafor transforms smiles through advanced orthodontic treatments. His precision and attention to detail ensure perfect teeth alignment for every patient.',
      achievements: ['300+ Perfect Smiles', 'Orthodontic Excellence Award', 'Advanced Training Certificate']
    }
  ];

  const clinicStats = [
    { number: '500+', label: 'Happy Patients', icon: '😊' },
    { number: '15+', label: 'Years Experience', icon: '🏆' },
    { number: '1000+', label: 'Procedures Done', icon: '🦷' },
    { number: '99%', label: 'Success Rate', icon: '✨' }
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We maintain the highest standards in dental care and patient service.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>
        </svg>
      )
    },
    {
      title: 'Compassion',
      description: 'Every patient receives personalized, caring treatment in a comfortable environment.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.84 4.61C19.5 3.28 17.38 3.28 16.04 4.61L12 8.65L7.96 4.61C6.62 3.28 4.5 3.28 3.16 4.61C1.82 5.95 1.82 8.07 3.16 9.41L12 18.25L20.84 9.41C22.18 8.07 22.18 5.95 20.84 4.61Z" fill="currentColor"/>
        </svg>
      )
    },
    {
      title: 'Innovation',
      description: 'We use cutting-edge technology and modern techniques for optimal results.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: 'Integrity',
      description: 'Honest, transparent communication and ethical practices in all we do.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
          <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        {/* About Header */}
        <div className={`about-header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-badge">
            <span className="badge-icon">👨‍⚕️</span>
            About BJ Dental Clinic
          </div>
          <h2>Your Trusted Dental Care Partners</h2>
          <p className="lead">
            Located in the heart of Ogunu, BJ Dental Clinic has been serving the community 
            with exceptional dental care for over 15 years. Our commitment to excellence, 
            combined with state-of-the-art technology and compassionate care, makes us 
            the premier choice for dental health in the region.
          </p>
        </div>

        {/* Clinic Stats */}
        <div className={`clinic-stats ${isVisible ? 'animate-fade-in-scale' : ''}`}>
          {clinicStats.map((stat, index) => (
            <div 
              key={index} 
              className="stat-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision">
          <div className={`mission-card ${isVisible ? 'animate-fade-in-left' : ''}`}>
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L13.09 8.26L22 9L17 14L18.18 22L12 18.27L5.82 22L7 14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>
              To provide exceptional, personalized dental care that improves the oral health 
              and overall well-being of our patients, while creating beautiful smiles that 
              last a lifetime.
            </p>
          </div>
          
          <div className={`vision-card ${isVisible ? 'animate-fade-in-right' : ''}`}>
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h3>Our Vision</h3>
            <p>
              To be the leading dental practice in Nigeria, recognized for clinical excellence, 
              innovative treatments, and exceptional patient experiences that set the standard 
              for modern dentistry.
            </p>
          </div>
        </div>

        {/* Our Values */}
        <div className={`our-values ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <h3>Our Core Values</h3>
          <div className="values-grid">
            {values.map((value, index) => (
              <div 
                key={index}
                className="value-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className={`team-section ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <h3>Meet Our Expert Team</h3>
          <p>Our highly qualified dentists bring years of experience and specialized training to provide you with the best possible care.</p>
          
          <div className="team-showcase">
            <div className="team-member-detail">
              <div className="member-image">
                <img 
                  src={teamMembers[activeTeamMember].image} 
                  alt={teamMembers[activeTeamMember].name}
                />
                <div className="member-badge">
                  <span>{teamMembers[activeTeamMember].experience}</span>
                </div>
              </div>
              
              <div className="member-info">
                <h4>{teamMembers[activeTeamMember].name}</h4>
                <p className="member-title">{teamMembers[activeTeamMember].title}</p>
                <p className="member-specialization">{teamMembers[activeTeamMember].specialization}</p>
                <p className="member-bio">{teamMembers[activeTeamMember].bio}</p>
                
                <div className="member-credentials">
                  <div className="credential-item">
                    <strong>Education:</strong> {teamMembers[activeTeamMember].education}
                  </div>
                  <div className="credential-item">
                    <strong>Certifications:</strong>
                    <ul>
                      {teamMembers[activeTeamMember].certifications.map((cert, index) => (
                        <li key={index}>{cert}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="member-achievements">
                  <h5>Key Achievements</h5>
                  <div className="achievement-list">
                    {teamMembers[activeTeamMember].achievements.map((achievement, index) => (
                      <span key={index} className="achievement-badge">{achievement}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="team-selector">
              {teamMembers.map((member, index) => (
                <button
                  key={member.id}
                  className={`team-selector-btn ${activeTeamMember === index ? 'active' : ''}`}
                  onClick={() => setActiveTeamMember(index)}
                >
                  <img src={member.image} alt={member.name} />
                  <div className="selector-info">
                    <span className="selector-name">{member.name}</span>
                    <span className="selector-title">{member.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`about-cta ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="cta-content">
            <h3>Ready to Experience Premium Dental Care?</h3>
            <p>Join hundreds of satisfied patients who trust BJ Dental Clinic for their oral health needs.</p>
            <div className="cta-buttons">
              <button className="btn btn-primary btn-lg">
                Book Consultation
              </button>
              <button className="btn btn-secondary btn-lg">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;