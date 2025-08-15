// Contact page component - displays contact information and reservation form
// Features interactive reservation system, location details, and contact methods

import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  // Form state management for reservation booking
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });

  // Form submission state for user feedback
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Handle input changes and update form state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Form validation before submission
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    
    return newErrors;
  };

  // Handle form submission with validation
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      // Form is valid - process reservation
      console.log('Reservation submitted:', formData);
      setIsSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          guests: '2',
          specialRequests: ''
        });
        setIsSubmitted(false);
      }, 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="contact-container">
      {/* Hero section with contact information */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Get in touch to make a reservation or plan your special event</p>
      </div>

      <div className="contact-content">
        {/* Contact Information Section: Address, phone, and hours */}
        <section className="contact-info">
          <h2>Get In Touch</h2>
          <div className="info-grid">
            {/* Location Details */}
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Location</h3>
              <p>123 Gourmet Street</p>
              <p>Downtown District</p>
              <p>City, State 12345</p>
              <a 
                href="https://maps.google.com/?q=123+Gourmet+Street+Downtown+District" 
                target="_blank" 
                rel="noopener noreferrer"
                className="directions-link"
              >
                Get Directions
              </a>
            </div>

            {/* Contact Methods */}
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Contact</h3>
              <p>Phone: (555) 123-4567</p>
              <p>Email: reservations@restaurant.com</p>
              <p>Event Planning: events@restaurant.com</p>
            </div>

            {/* Operating Hours */}
            <div className="info-card">
              <div className="info-icon">🕒</div>
              <h3>Hours</h3>
              <div className="hours-list">
                <div>
                  <span>Monday - Thursday</span>
                  <span>5:00 PM - 10:00 PM</span>
                </div>
                <div>
                  <span>Friday - Saturday</span>
                  <span>5:00 PM - 11:00 PM</span>
                </div>
                <div>
                  <span>Sunday</span>
                  <span>4:00 PM - 9:00 PM</span>
                </div>
                <div className="hours-note">
                  <em>Closed on major holidays</em>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reservation Form Section: Interactive booking system */}
        <section className="reservation-section">
          <h2>Make a Reservation</h2>
          
          {isSubmitted ? (
            // Success message after form submission
            <div className="success-message">
              <div className="success-icon">✅</div>
              <h3>Reservation Confirmed!</h3>
              <p>
                Thank you for your reservation. We'll send a confirmation email 
                shortly with all the details.
              </p>
            </div>
          ) : (
            // Reservation form with validation
            <form className="reservation-form" onSubmit={handleSubmit}>
              {/* Personal Information Section */}
              <div className="form-section">
                <h3>Your Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={errors.name ? 'error' : ''}
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'error' : ''}
                      placeholder="john@example.com"
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>

              {/* Reservation Details Section */}
              <div className="form-section">
                <h3>Reservation Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">Date *</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={errors.date ? 'error' : ''}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    {errors.date && <span className="error-message">{errors.date}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="time">Time *</label>
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={errors.time ? 'error' : ''}
                    >
                      <option value="">Select a time</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="17:30">5:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:00">9:00 PM</option>
                    </select>
                    {errors.time && <span className="error-message">{errors.time}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="guests">Number of Guests</label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} {i === 0 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Special Requests Section */}
              <div className="form-section">
                <h3>Special Requests</h3>
                <div className="form-group">
                  <label htmlFor="specialRequests">Dietary restrictions or special occasions</label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Please let us know about any dietary restrictions, allergies, or special occasions..."
                  />
                </div>
              </div>

              {/* Form Submission */}
              <button type="submit" className="submit-btn">
                Reserve Table
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};

export default Contact;