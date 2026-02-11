import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { 
  FaHeartbeat, 
  FaBrain, 
  FaBone, 
  FaProcedures,
  FaUserMd,
  FaPhone,
  FaEnvelope,
  FaUser,
  FaClipboardList,
  FaCommentMedical,
  FaHospital,
  FaStethoscope,
  FaSyringe,
  FaBed,
  FaFileMedical,
  FaQuestionCircle,
  FaCalendar,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle
} from 'react-icons/fa';
import '../css/surgicalservices.css';
import Navigation from './Navigation';

export default function SurgicalServices() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const formRef = useRef(null);

  const onSubmit = (data) => {
    console.log(data);
    alert('Thank you for your inquiry! We will contact you shortly.');
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate form fields sequentially
            if (entry.target.classList.contains('contact-form-section')) {
              const formGroups = formRef.current.querySelectorAll('.form-group');
              formGroups.forEach((group, index) => {
                setTimeout(() => {
                  group.classList.add('visible');
                }, index * 100);
              });
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    // Observe all sections
    const sections = document.querySelectorAll('.surgical-team, .testimonials, .contact-form-section, .faq');
    sections.forEach((section) => observer.observe(section));

    // Observe cards individually
    const cards = document.querySelectorAll('.service-card, .team-member, .testimonial, .faq-item');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <Navigation />
      
      <div className="surgical-services" style={{ marginTop: '60px' }}>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1><FaHospital /> Advanced Surgical Services</h1>
            <p>Compassionate care meets cutting-edge surgical technology</p>
            <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaCheckCircle /> Board-Certified Surgeons
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaClock /> 24/7 Emergency Care
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaMapMarkerAlt /> State-of-the-Art Facilities
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="services-overview">
          <h2><FaStethoscope /> Our Surgical Specialties</h2>
          <div className="services-grid">
            {[
              { icon: <FaProcedures />, title: "General Surgery", desc: "Comprehensive surgical care including appendectomies, hernia repairs, and more.", color: "#4CAF50" },
              { icon: <FaHeartbeat />, title: "Cardiac Surgery", desc: "Advanced procedures for heart conditions including bypass surgery and valve replacements.", color: "#2196F3" },
              { icon: <FaBone />, title: "Orthopedic Surgery", desc: "Specialized care for bones, joints, and muscles including joint replacements.", color: "#FF9800" },
              { icon: <FaBrain />, title: "Neurosurgery", desc: "Expert treatment for conditions affecting the brain, spine, and nervous system.", color: "#9C27B0" }
            ].map((service, index) => (
              <div key={index} className="service-card" style={{ borderTopColor: service.color }}>
                <div className="icon" style={{ color: service.color }}>{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Surgical Team */}
        <section className="surgical-team">
          <h2><FaUserMd /> Meet Our Surgical Team</h2>
          <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 40px', fontSize: '1.1rem' }}>
            Our board-certified surgeons bring years of experience and specialized training to provide the highest quality care.
          </p>
          <div className="team-grid">
            {[
              { name: "Dr. Sarah Johnson", role: "Chief of Surgery", specialty: "General & Laparoscopic Surgery", experience: "15+ years" },
              { name: "Dr. Michael Chen", role: "Cardiothoracic Surgeon", specialty: "Cardiac & Vascular Procedures", experience: "12+ years" },
              { name: "Dr. Emily Rodriguez", role: "Orthopedic Surgeon", specialty: "Joint Replacement Specialist", experience: "10+ years" }
            ].map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-photo">
                  <FaUserMd size={60} />
                </div>
                <h3>{member.name}</h3>
                <p style={{ fontWeight: '600', color: '#3949ab' }}>{member.role}</p>
                <p className="specialty">{member.specialty}</p>
                <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '10px' }}>
                  Experience: {member.experience}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Patient Testimonials */}
        <section className="testimonials">
          <h2><FaCommentMedical /> Patient Experiences</h2>
          <div className="testimonial-slider">
            <div className="testimonial">
              <p>"The surgical team was exceptional. My recovery was faster than expected thanks to their minimally invasive approach. The entire process was seamless and stress-free."</p>
              <p className="author">- Robert T., Cardiac Surgery Patient</p>
            </div>
            <div className="testimonial">
              <p>"From consultation to post-op care, every detail was handled with professionalism and compassion. The staff made me feel comfortable and informed throughout my journey."</p>
              <p className="author">- Maria G., Orthopedic Surgery Patient</p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="contact-form-section">
          <h2><FaClipboardList /> Request a Consultation</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', opacity: 0.9, maxWidth: '800px', margin: '0 auto 40px' }}>
            Fill out the form below and our team will contact you within 24 hours to schedule your consultation.
          </p>
          
          <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="surgery-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name"><FaUser /> Full Name</label>
                <input
                  id="name"
                  type="text"
                  {...register('name', { required: 'Name is required' })}
                  className={errors.name ? 'error' : ''}
                  placeholder="Enter your full name"
                />
                {errors.name && <span className="error-message">{errors.name.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email"><FaEnvelope /> Email Address</label>
                <input
                  id="email"
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className={errors.email ? 'error' : ''}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="error-message">{errors.email.message}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone"><FaPhone /> Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: 'Please enter a valid 10-digit phone number'
                    }
                  })}
                  className={errors.phone ? 'error' : ''}
                  placeholder="(123) 456-7890"
                />
                {errors.phone && <span className="error-message">{errors.phone.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="service"><FaFileMedical /> Service of Interest</label>
                <select
                  id="service"
                  {...register('service', { required: 'Please select a service' })}
                  className={errors.service ? 'error' : ''}
                >
                  <option value="">Select a service</option>
                  <option value="general">General Surgery</option>
                  <option value="cardiac">Cardiac Surgery</option>
                  <option value="orthopedic">Orthopedic Surgery</option>
                  <option value="neurosurgery">Neurosurgery</option>
                  <option value="other">Other Surgical Service</option>
                </select>
                {errors.service && <span className="error-message">{errors.service.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="preferred-date"><FaCalendar /> Preferred Consultation Date</label>
              <input
                id="preferred-date"
                type="date"
                {...register('preferredDate')}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message"><FaCommentMedical /> Additional Information</label>
              <textarea
                id="message"
                {...register('message')}
                rows="4"
                placeholder="Please provide any additional details about your condition or questions you may have..."
              />
            </div>

            <button type="submit" className="submit-btn">
              <FaClipboardList /> Submit Request
            </button>
            
            <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#666' }}>
              By submitting this form, you agree to our Privacy Policy. We'll contact you within 24 hours.
            </p>
          </form>
        </section>

        {/* FAQ Section */}
        <section className="faq">
          <h2><FaQuestionCircle /> Frequently Asked Questions</h2>
          <div className="faq-item">
            <h3><FaSyringe /> What types of anesthesia are available?</h3>
            <p>We offer general, regional, and local anesthesia options tailored to your procedure and health status. Our anesthesiologists will discuss the best option for you during your pre-operative consultation.</p>
          </div>
          <div className="faq-item">
            <h3><FaBed /> How long is the typical recovery period?</h3>
            <p>Recovery varies by procedure, but our team provides personalized recovery plans. Most patients see significant improvement within 2-6 weeks, with full recovery typically taking 3-6 months depending on the procedure.</p>
          </div>
          <div className="faq-item">
            <h3><FaFileMedical /> Do you accept my insurance?</h3>
            <p>We work with most major insurance providers. Our billing department can verify your coverage before your procedure and help you understand your financial responsibility.</p>
          </div>
          <div className="faq-item">
            <h3><FaClock /> How soon can I schedule surgery after consultation?</h3>
            <p>Depending on the urgency and procedure type, surgeries can typically be scheduled within 1-3 weeks after consultation. Emergency procedures are handled immediately.</p>
          </div>
        </section>
      </div>
    </div>
  );
}