import React from 'react';
import '../css/diagnosticImaging.css'; // Assume we'll create this CSS file
import Navigation from './Navigation'; // Add this import

export default function DiagnosticImaging() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Appointment request submitted! We will contact you shortly.');
  };

  return (
    <div>
      {/* Add Navigation component */}
      <Navigation />
      
      <div className="imaging-container" style={{ marginTop: '60px' }}>
        <div className="imaging-hero">
          <h1>Advanced Diagnostic Imaging Services</h1>
          <p>Precision imaging for accurate diagnoses and better patient outcomes</p>
        </div>

        <div className="imaging-services">
          <h2>Our Imaging Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🩺</div>
              <h3>X-Ray Imaging</h3>
              <p>Quick and painless imaging for bones, chest, and dental examinations.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🧲</div>
              <h3>MRI Scans</h3>
              <p>Detailed images of organs and tissues using magnetic fields and radio waves.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🌀</div>
              <h3>CT Scans</h3>
              <p>Cross-sectional views of your body for comprehensive diagnosis.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">👶</div>
              <h3>Ultrasound</h3>
              <p>Safe imaging for pregnancy monitoring and abdominal examinations.</p>
            </div>
          </div>
        </div>

        <div className="imaging-benefits">
          <h2>Why Choose Our Imaging Center?</h2>
          <ul>
            <li>State-of-the-art equipment with the latest technology</li>
            <li>Board-certified radiologists interpreting all scans</li>
            <li>Quick turnaround time for results</li>
            <li>Comfortable and patient-friendly environment</li>
            <li>Accepting most major insurance plans</li>
          </ul>
        </div>

        <div className="imaging-form">
          <h2>Schedule an Imaging Appointment</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" required />
            </div>
            <div className="form-group">
              <label htmlFor="service">Service Needed</label>
              <select id="service" name="service" required>
                <option value="">Select a service</option>
                <option value="xray">X-Ray</option>
                <option value="mri">MRI</option>
                <option value="ct">CT Scan</option>
                <option value="ultrasound">Ultrasound</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="date">Preferred Date</label>
              <input type="date" id="date" name="date" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Additional Information</label>
              <textarea id="message" name="message" rows="4"></textarea>
            </div>
            <button type="submit" className="submit-btn">Request Appointment</button>
          </form>
        </div>

        <div className="imaging-faq">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-item">
            <h3>How should I prepare for my imaging test?</h3>
            <p>Preparation depends on the type of exam. For MRI, you may need to avoid metal objects. For some CT scans, fasting might be required. We'll provide specific instructions when you schedule.</p>
          </div>
          <div className="faq-item">
            <h3>How long does it take to get results?</h3>
            <p>Most results are available to your referring physician within 24-48 hours. Urgent cases are prioritized.</p>
          </div>
          <div className="faq-item">
            <h3>Is diagnostic imaging safe?</h3>
            <p>All our imaging procedures follow strict safety protocols. We use the lowest possible radiation doses for X-rays and CT scans while maintaining diagnostic quality.</p>
          </div>
        </div>
      </div>
    </div>
  );
}