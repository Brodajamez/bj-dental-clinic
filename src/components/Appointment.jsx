import React, { useState, useEffect } from 'react';
import './Appointment.css';

const Appointment = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
    urgency: 'routine',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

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

    const section = document.getElementById('appointment');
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
    { value: 'cleaning', label: 'Teeth Cleaning & Hygiene' },
    { value: 'whitening', label: 'Teeth Whitening' },
    { value: 'orthodontics', label: 'Orthodontics (Braces)' },
    { value: 'fillings', label: 'Dental Fillings' },
    { value: 'pediatric', label: 'Pediatric Dentistry' },
    { value: 'emergency', label: 'Emergency Dental Care' },
    { value: 'consultation', label: 'General Consultation' }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateWhatsAppMessage = () => {
    const selectedService = services.find(s => s.value === formData.service);
    const serviceName = selectedService ? selectedService.label : 'General Consultation';
    const servicePrice = 'Contact for pricing';
    
    return `🦷 *BJ Dental Clinic - Appointment Request*

👤 *Patient Information:*
Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email}

📋 *Appointment Details:*
Service: ${serviceName}
Estimated Cost: ${servicePrice}
Preferred Date: ${formData.preferredDate}
Preferred Time: ${formData.preferredTime}
Urgency: ${formData.urgency.charAt(0).toUpperCase() + formData.urgency.slice(1)}

💬 *Additional Message:*
${formData.message || 'No additional message'}

---
Please confirm this appointment or suggest alternative times. Thank you! 🙏`;
  };

  const handleWhatsAppSubmit = () => {
    const message = generateWhatsAppMessage();
    const whatsappNumber = '+2348123456789'; // Replace with actual clinic WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    setSubmitStatus('whatsapp');
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate email submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('email');
      // Reset form after successful submission
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        service: '',
        preferredDate: '',
        preferredTime: '',
        urgency: 'routine',
        message: ''
      });
    }, 2000);
  };

  const isFormValid = () => {
    return formData.fullName && formData.phone && formData.email && 
           formData.service && formData.preferredDate && formData.preferredTime;
  };

  // Get tomorrow's date as minimum date
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <section id="appointment" className="appointment section-padding">
      <div className="container">
        {/* Appointment Header */}
        <div className={`appointment-header ${isVisible ? 'animate-fade-in-up' : ''}`}>
          <div className="section-badge">
            <span className="badge-icon">📅</span>
            Book Your Appointment
          </div>
          <h2>Schedule Your Visit Today</h2>
          <p className="lead">
            Take the first step towards a healthier, brighter smile. Our convenient booking system 
            allows you to choose your preferred appointment time and service.
          </p>
        </div>

        <div className="appointment-content">
          {/* Appointment Form */}
          <div className={`appointment-form-container ${isVisible ? 'animate-fade-in-left' : ''}`}>
            <form className="appointment-form" onSubmit={handleEmailSubmit}>
              <div className="form-header">
                <h3>Appointment Details</h3>
                <p>Please fill in your information to book an appointment</p>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+234 xxx xxx xxxx"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Select Service *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service.value} value={service.value}>
                        {service.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="preferredDate">Preferred Date *</label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    min={getTomorrowDate()}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="preferredTime">Preferred Time *</label>
                  <select
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select time slot</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="urgency">Urgency Level</label>
                  <select
                    id="urgency"
                    name="urgency"
                    value={formData.urgency}
                    onChange={handleInputChange}
                  >
                    <option value="routine">Routine Check-up</option>
                    <option value="moderate">Moderate (Within a week)</option>
                    <option value="urgent">Urgent (ASAP)</option>
                    <option value="emergency">Emergency</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">Additional Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Please describe your symptoms or any specific concerns..."
                    rows="4"
                  ></textarea>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-success btn-lg whatsapp-btn"
                  onClick={handleWhatsAppSubmit}
                  disabled={!isFormValid()}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382C17.367 14.382 17.261 14.382 17.156 14.382C16.909 14.507 16.61 14.749 16.403 15.066C16.097 15.525 15.722 15.854 15.722 15.854C15.722 15.854 15.347 16.183 15.041 16.642C14.834 16.959 14.535 17.201 14.288 17.326C14.183 17.326 14.077 17.326 13.972 17.326C13.725 17.201 13.426 16.959 13.219 16.642C12.913 16.183 12.538 15.854 12.538 15.854C12.538 15.854 12.163 16.183 11.857 16.642C11.65 16.959 11.351 17.201 11.104 17.326C10.999 17.326 10.893 17.326 10.788 17.326C10.541 17.201 10.242 16.959 10.035 16.642C9.729 16.183 9.354 15.854 9.354 15.854C9.354 15.854 8.979 16.183 8.673 16.642C8.466 16.959 8.167 17.201 7.92 17.326C7.815 17.326 7.709 17.326 7.604 17.326C7.357 17.201 7.058 16.959 6.851 16.642C6.545 16.183 6.17 15.854 6.17 15.854C6.17 15.854 5.795 16.183 5.489 16.642C5.282 16.959 4.983 17.201 4.736 17.326C4.631 17.326 4.525 17.326 4.42 17.326C4.173 17.201 3.874 16.959 3.667 16.642C3.361 16.183 2.986 15.854 2.986 15.854S2.986 15.525 3.292 15.066C3.499 14.749 3.798 14.507 4.045 14.382C4.15 14.382 4.256 14.382 4.361 14.382C4.608 14.507 4.907 14.749 5.114 15.066C5.42 15.525 5.795 15.854 5.795 15.854S6.17 15.525 6.476 15.066C6.683 14.749 6.982 14.507 7.229 14.382C7.334 14.382 7.44 14.382 7.545 14.382C7.792 14.507 8.091 14.749 8.298 15.066C8.604 15.525 8.979 15.854 8.979 15.854S9.354 15.525 9.66 15.066C9.867 14.749 10.166 14.507 10.413 14.382C10.518 14.382 10.624 14.382 10.729 14.382C10.976 14.507 11.275 14.749 11.482 15.066C11.788 15.525 12.163 15.854 12.163 15.854S12.538 15.525 12.844 15.066C13.051 14.749 13.35 14.507 13.597 14.382C13.702 14.382 13.808 14.382 13.913 14.382C14.16 14.507 14.459 14.749 14.666 15.066C14.972 15.525 15.347 15.854 15.347 15.854S15.722 15.525 16.028 15.066C16.235 14.749 16.534 14.507 16.781 14.382C16.886 14.382 16.992 14.382 17.097 14.382C17.344 14.507 17.643 14.749 17.85 15.066C18.156 15.525 18.531 15.854 18.531 15.854S18.531 16.183 18.225 16.642C18.018 16.959 17.719 17.201 17.472 17.326Z" fill="currentColor"/>
                  </svg>
                  Book via WhatsApp
                </button>
                
                <button
                  type="submit"
                  className="btn btn-primary btn-lg email-btn"
                  disabled={!isFormValid() || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner"></div>
                      Booking...
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Book via Email
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Success Messages */}
            {submitStatus === 'whatsapp' && (
              <div className="success-message whatsapp-success">
                <div className="success-icon">✅</div>
                <h4>WhatsApp Opened!</h4>
                <p>Your appointment request has been prepared. Please send the message to complete your booking.</p>
              </div>
            )}

            {submitStatus === 'email' && (
              <div className="success-message email-success">
                <div className="success-icon">📧</div>
                <h4>Appointment Request Sent!</h4>
                <p>Thank you! We've received your appointment request and will contact you within 24 hours to confirm.</p>
              </div>
            )}
          </div>

          {/* Appointment Info Sidebar */}
          <div className={`appointment-sidebar ${isVisible ? 'animate-fade-in-right' : ''}`}>
            <div className="sidebar-card contact-info">
              <h4>Contact Information</h4>
              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59531 1.99522 8.06579 2.16708 8.43376 2.48353C8.80173 2.79999 9.04207 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.8939 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5865 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9585 21.2094 15.2032 21.5265 15.5775C21.8437 15.9518 22.0122 16.4296 22 16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+234 812 345 6789</span>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">info@bjdentalclinic.com</span>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">123 Health Street, Ogunu, Delta State</span>
                </div>
              </div>
            </div>

            <div className="sidebar-card working-hours">
              <h4>Working Hours</h4>
              <div className="hours-list">
                <div className="hours-item">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="hours-item">
                  <span>Saturday</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="hours-item">
                  <span>Sunday</span>
                  <span>Emergency Only</span>
                </div>
              </div>
            </div>

            <div className="sidebar-card emergency-note">
              <div className="emergency-icon">🚨</div>
              <h4>Emergency Care</h4>
              <p>For dental emergencies outside working hours, please call our emergency line or visit the nearest hospital.</p>
              <button className="btn btn-outline btn-sm emergency-btn">
                Emergency Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;