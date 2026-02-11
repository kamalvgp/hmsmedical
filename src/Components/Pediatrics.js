import React, { useState, useEffect, useRef } from 'react';
import '../css/pediatrics.css';
import Navigation from './Navigation'; // Add this import

export default function Pediatrics() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    childAge: '',
    message: '',
    appointmentType: 'well-visit'
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const sectionRefs = useRef([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Animation feedback
    const form = e.target;
    form.classList.add('submitting');
    
    setTimeout(() => {
      setSubmitted(true);
      form.classList.remove('submitting');
      setFormData({
        name: '',
        email: '',
        phone: '',
        childAge: '',
        message: '',
        appointmentType: 'well-visit'
      });
    }, 800);
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Counter animation
  useEffect(() => {
    const counters = document.querySelectorAll('.animate-count');
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-count');
        const count = +counter.innerText;
        const increment = target / 200;
        
        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 10);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            updateCount();
            observer.unobserve(counter);
          }
        });
      });
      
      observer.observe(counter);
    });
  }, []);

  const services = [
    { icon: '🩺', title: 'Well-Child Visits', desc: 'Regular check-ups to monitor growth, development, and overall health from infancy through adolescence.', link: 'Schedule Visit →' },
    { icon: '💉', title: 'Immunizations', desc: 'Complete vaccination schedules to protect against preventable diseases, following CDC guidelines.', link: 'View Schedule →' },
    { icon: '🤒', title: 'Sick Visits', desc: 'Prompt care for illnesses, infections, and injuries with same-day appointments available.', link: 'Call Now →' },
    { icon: '📊', title: 'Developmental Screening', desc: 'Comprehensive assessments of physical, cognitive, and social-emotional development.', link: 'Learn More →' },
    { icon: '🦷', title: 'Pediatric Dentistry', desc: 'Specialized dental care for children, including preventive care and treatment.', link: 'Book Cleaning →' },
    { icon: '🧠', title: 'Behavioral Health', desc: 'Support for ADHD, anxiety, depression, and other behavioral concerns.', link: 'Get Support →' },
  ];

  const features = [
    { icon: '🏥', title: 'Child-Friendly Environment', desc: 'Colorful, welcoming spaces with play areas to make visits comfortable' },
    { icon: '👨‍⚕️', title: 'Expert Pediatricians', desc: 'Board-certified specialists with additional training in child development' },
    { icon: '💬', title: 'Parent Education', desc: 'Resources and guidance to support your child\'s health at home' },
    { icon: '📱', title: 'Telehealth Options', desc: 'Virtual visits available for follow-ups and minor concerns' },
  ];

  const team = [
    { id: 'doc1', name: 'Dr. Sarah Johnson', specialty: 'General Pediatrics', bio: 'With 15 years of experience, Dr. Johnson specializes in newborn care and adolescent medicine.' },
    { id: 'doc2', name: 'Dr. Michael Chen', specialty: 'Pediatric Cardiology', bio: 'Expert in childhood heart conditions and preventive cardiology for high-risk patients.' },
    { id: 'doc3', name: 'Dr. Alicia Gomez', specialty: 'Developmental Pediatrics', bio: 'Specializing in autism spectrum disorders and learning disabilities.' },
  ];

  const testimonials = [
    { quote: "Dr. Johnson has been our pediatrician for all three of our children. She's patient, knowledgeable, and truly cares.", author: "The Williams Family" },
    { quote: "The office is so welcoming for kids. My son actually looks forward to his check-ups now!", author: "Maria G." },
    { quote: "When my daughter was sick at 2AM, the on-call doctor walked me through everything calmly. Lifesavers!", author: "James T." },
  ];

  return (
    <div>
      {/* Add Navigation component */}
      <Navigation />
      
      <div className="pediatrics-container">
        {/* Hero Section */}
        <div className="pediatrics-hero" style={{ marginTop: '60px' }}> {/* Add margin top for fixed navbar */}
          <div className="hero-background">
            <div className="floating-shapes">
              <div className="shape shape1"></div>
              <div className="shape shape2"></div>
              <div className="shape shape3"></div>
            </div>
          </div>
          <div className="hero-content">
            <h1 className="hero-title animate-float">
              <span className="title-word title-word1">Pediatric</span>
              <span className="title-word title-word2">Care</span>
              <span className="title-word title-word3">Center</span>
            </h1>
            <p className="subtitle animate-slide-up">Compassionate care for your child's health and development</p>
            <button 
              className="cta-button pulse-animation"
              onClick={() => document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' })}
            >
              Schedule an Appointment
              <span className="button-sparkle">✨</span>
            </button>
          </div>
          <div className="scroll-indicator">
            <div className="mouse">
              <div className="wheel"></div>
            </div>
            <p>Scroll to explore</p>
          </div>
        </div>

        {/* Services Section */}
        <section 
          ref={el => sectionRefs.current[0] = el} 
          className="services-section fade-in-section"
        >
          <h2 className="section-title">
            <span className="title-underline">Our Pediatric Services</span>
          </h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`service-card ${activeCard === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="card-glow"></div>
                <div className="icon-wrapper">
                  <span className="icon animate-bounce">{service.icon}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#appointment" className="learn-more">
                  {service.link}
                  <span className="arrow">→</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section 
          ref={el => sectionRefs.current[1] = el} 
          className="info-section fade-in-section"
        >
          <div className="info-text">
            <h2 className="section-title">
              <span className="title-underline">Our Approach to Pediatric Care</span>
            </h2>
            <p className="lead-text">We believe in family-centered care that addresses both physical and emotional needs. Our board-certified pediatricians provide evidence-based medicine in a child-friendly environment designed to reduce anxiety and promote healing.</p>
            
            <div className="feature-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon">{feature.icon}</div>
                  </div>
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="info-image">
            <div className="image-container">
              <div className="floating-stats">
                <div className="stat-card">
                  <div className="stat-number animate-count" data-count="10000">0</div>
                  <div className="stat-label">Children in Care</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number animate-count" data-count="2005">0</div>
                  <div className="stat-label">Trusted Since</div>
                </div>
              </div>
              <div className="image-placeholder">
                <div className="image-overlay">
                  <h3>Trusted by Families Since 2005</h3>
                  <p>Over 10,000 children in our care</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section 
          ref={el => sectionRefs.current[2] = el} 
          className="team-section fade-in-section"
        >
          <h2 className="section-title">
            <span className="title-underline">Meet Our Pediatric Team</span>
          </h2>
          <div className="team-grid">
            {team.map((doctor, index) => (
              <div key={index} className="team-card">
                <div className="card-inner">
                  <div className={`doctor-image ${doctor.id} animate-float-delayed`}></div>
                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <p className="specialty">{doctor.specialty}</p>
                    <p className="bio">{doctor.bio}</p>
                    <div className="doctor-contact">
                      <button className="contact-btn">View Profile</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Appointment Form */}
        <section 
          id="appointment" 
          ref={el => sectionRefs.current[3] = el} 
          className="appointment-section fade-in-section"
        >
          <div className="form-container">
            <h2 className="section-title">
              <span className="title-underline">Schedule an Appointment</span>
            </h2>
            
            {submitted ? (
              <div className="success-message animate-success">
                <div className="success-icon">✓</div>
                <h3>Thank You!</h3>
                <p>We've received your request and will contact you within 24 hours to confirm your appointment.</p>
                <div className="confetti">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="confetti-piece" style={{
                      animationDelay: `${i * 0.1}s`,
                      backgroundColor: `hsl(${Math.random() * 360}, 100%, 65%)`
                    }}></div>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="appointment-form">
                <div className="form-group">
                  <label htmlFor="name">
                    <span className="label-icon">👤</span>
                    Parent/Guardian Name
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                    className="input-field"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">
                      <span className="label-icon">✉️</span>
                      Email
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                      className="input-field"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">
                      <span className="label-icon">📱</span>
                      Phone
                    </label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone}
                      onChange={handleChange}
                      required 
                      className="input-field"
                      placeholder="(123) 456-7890"
                    />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="childAge">
                      <span className="label-icon">👶</span>
                      Child's Age
                    </label>
                    <select 
                      id="childAge" 
                      name="childAge" 
                      value={formData.childAge}
                      onChange={handleChange}
                      required
                      className="select-field"
                    >
                      <option value="">Select Age</option>
                      <option value="newborn">Newborn (0-3 months)</option>
                      <option value="infant">Infant (3-12 months)</option>
                      <option value="toddler">Toddler (1-3 years)</option>
                      <option value="preschool">Preschool (3-5 years)</option>
                      <option value="school">School Age (5-12 years)</option>
                      <option value="teen">Teen (13-18 years)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="appointmentType">
                      <span className="label-icon">📅</span>
                      Appointment Type
                    </label>
                    <select 
                      id="appointmentType" 
                      name="appointmentType" 
                      value={formData.appointmentType}
                      onChange={handleChange}
                      required
                      className="select-field"
                    >
                      <option value="well-visit">Well Child Visit</option>
                      <option value="sick-visit">Sick Visit</option>
                      <option value="vaccination">Vaccination</option>
                      <option value="follow-up">Follow-up</option>
                      <option value="consultation">Consultation</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">
                    <span className="label-icon">💬</span>
                    Additional Information
                  </label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="textarea-field"
                    placeholder="Any specific concerns or requests..."
                  ></textarea>
                </div>
                
                <button type="submit" className="submit-button submit-glow">
                  <span className="button-text">Request Appointment</span>
                  <span className="submit-spinner"></span>
                </button>
              </form>
            )}
          </div>
          
          <div className="contact-info">
            <div className="contact-card">
              <h3 className="contact-title">Contact Information</h3>
              <div className="contact-items">
                <div className="contact-item animate-slide-left">
                  <span className="contact-icon">📞</span>
                  <div>
                    <p className="contact-label">Main Office</p>
                    <p className="contact-value">(555) 123-4567</p>
                  </div>
                </div>
                <div className="contact-item animate-slide-left" style={{animationDelay: '0.1s'}}>
                  <span className="contact-icon">📱</span>
                  <div>
                    <p className="contact-label">After Hours</p>
                    <p className="contact-value">(555) 987-6543</p>
                  </div>
                </div>
                <div className="contact-item animate-slide-left" style={{animationDelay: '0.2s'}}>
                  <span className="contact-icon">✉️</span>
                  <div>
                    <p className="contact-label">Email</p>
                    <p className="contact-value">info@pediatriccare.com</p>
                  </div>
                </div>
                <div className="contact-item animate-slide-left" style={{animationDelay: '0.3s'}}>
                  <span className="contact-icon">🏢</span>
                  <div>
                    <p className="contact-label">Address</p>
                    <p className="contact-value">123 Wellness Way, Healthville, HV 12345</p>
                  </div>
                </div>
              </div>
              
              <div className="hours-card">
                <h4>Office Hours</h4>
                <div className="hours-grid">
                  <div className="hours-item">
                    <span className="hours-days">Mon-Fri</span>
                    <span className="hours-time">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span className="hours-days">Saturday</span>
                    <span className="hours-time">9:00 AM - 2:00 PM</span>
                  </div>
                  <div className="hours-item">
                    <span className="hours-days">Sunday</span>
                    <span className="hours-time closed">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Banner */}
        <div className="emergency-banner">
          <div className="emergency-content">
            <div className="emergency-icon">🚨</div>
            <div className="emergency-text">
              <h3>After-Hours Emergency Care</h3>
              <p>For urgent medical needs outside regular hours, call our emergency line at <strong className="highlight">(555) 987-6543</strong> or visit our affiliated children's hospital emergency department at <strong className="highlight">456 Emergency Lane, Healthville</strong>.</p>
            </div>
            <div className="emergency-pulse"></div>
          </div>
        </div>

        {/* Testimonials */}
        <section 
          ref={el => sectionRefs.current[4] = el} 
          className="testimonials fade-in-section"
        >
          <h2 className="section-title">
            <span className="title-underline">What Parents Say</span>
          </h2>
          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="quote-mark">"</div>
                <div className="quote">{testimonial.quote}</div>
                <div className="author">— {testimonial.author}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}