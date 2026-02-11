import React, { useState, useEffect, useRef } from 'react';
import '../css/homecare.css'; // We'll create this CSS file separately
import Navigation from './Navigation'; // Add this import

export default function Homecare() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    service: '',
    date: '',
    time: '',
    frequency: 'once',
    notes: '',
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    // Add animation class to form elements when they come into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const formElements = document.querySelectorAll('.form-group, .form-section');
    formElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.service) newErrors.service = 'Service is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        // In a real app, you would send this data to your backend
        console.log('Form submitted:', formData);
        setIsSubmitted(true);
        setIsLoading(false);
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            address: '',
            service: '',
            date: '',
            time: '',
            frequency: 'once',
            notes: '',
            agreeTerms: false
          });
          setIsSubmitted(false);
        }, 3000);
      }, 1500);
    } else {
      // Add shake animation to form
      if (formRef.current) {
        formRef.current.classList.add('shake');
        setTimeout(() => {
          if (formRef.current) {
            formRef.current.classList.remove('shake');
          }
        }, 500);
      }
    }
  };

  const services = [
    'Elderly Care',
    'Post-Surgery Care',
    'Child Care',
    'Disability Care',
    'Medical Nursing',
    'Housekeeping',
    'Physical Therapy',
    'Other'
  ];

  if (isSubmitted) {
    return (
      <div>
        <Navigation />
        <div className="success-message" style={{ marginTop: '80px' }}>
          <h2>Thank You!</h2>
          <p>Your homecare service request has been submitted successfully.</p>
          <p>Our team will contact you shortly to confirm the details.</p>
          <div className="loading-bar"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Add Navigation component */}
      <Navigation />
      
      <div className="homecare-container" style={{ marginTop: '60px' }}>
        <div className="homecare-header">
          <h2>Homecare Service Request</h2>
          <p>Fill out the form below to request professional homecare services. Our team will contact you within 24 hours to confirm your appointment.</p>
        </div>

        <div className="homecare-content">
          <form ref={formRef} onSubmit={handleSubmit} className="homecare-form">
            <div className="form-section">
              <h3>Personal Information</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name*</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="Enter your full name"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email*</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="Enter your email address"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number*</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="address">Full Address*</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={errors.address ? 'error' : ''}
                  rows="3"
                  placeholder="Enter your full address including city and zip code"
                />
                {errors.address && <span className="error-message">{errors.address}</span>}
              </div>
            </div>

            <div className="form-section">
              <h3>Service Details</h3>
              <div className="form-group">
                <label htmlFor="service">Service Needed*</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={errors.service ? 'error' : ''}
                >
                  <option value="">Select a service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
                {errors.service && <span className="error-message">{errors.service}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date*</label>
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
                  <label htmlFor="time">Preferred Time*</label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={errors.time ? 'error' : ''}
                  />
                  {errors.time && <span className="error-message">{errors.time}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="frequency">Service Frequency</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      name="frequency"
                      value="once"
                      checked={formData.frequency === 'once'}
                      onChange={handleChange}
                    />
                    One-time service
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="frequency"
                      value="weekly"
                      checked={formData.frequency === 'weekly'}
                      onChange={handleChange}
                    />
                    Weekly
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="frequency"
                      value="daily"
                      checked={formData.frequency === 'daily'}
                      onChange={handleChange}
                    />
                    Daily
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">Additional Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Any special requirements or instructions..."
                />
              </div>
            </div>

            <div className="form-section">
              <div className="form-group checkbox-group">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className={errors.agreeTerms ? 'error' : ''}
                />
                <label htmlFor="agreeTerms">
                  I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>*
                </label>
                {errors.agreeTerms && <span className="error-message">{errors.agreeTerms}</span>}
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>

          <div className="homecare-info">
            <h3>Why Choose Our Homecare Services?</h3>
            <ul>
              <li>Certified and experienced caregivers</li>
              <li>Personalized care plans</li>
              <li>Available 24/7 for emergencies</li>
              <li>Regular quality checks</li>
              <li>Affordable pricing options</li>
            </ul>

            <div className="contact-info">
              <h3>Need Immediate Assistance?</h3>
              <p>Call us at: <strong>1-800-HOMECARE</strong></p>
              <p>Email: <strong>support@homecare.example.com</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}