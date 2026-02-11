import React, { useState, useEffect, useRef } from 'react';
import Navigation from './Navigation';

const AmbulanceBooking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    emergencyType: 'general',
    patientCondition: 'stable',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const [activeSection, setActiveSection] = useState('info');
  const [isScrolling, setIsScrolling] = useState(false);

  const formRef = useRef(null);
  const infoRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      clearTimeout(window.scrollTimer);
      window.scrollTimer = setTimeout(() => setIsScrolling(false), 150);

      const scrollPosition = window.scrollY + 100;
      
      if (formRef.current && infoRef.current) {
        const formTop = formRef.current.offsetTop;
        const infoTop = infoRef.current.offsetTop;
        
        if (scrollPosition > formTop) {
          setActiveSection('form');
        } else if (scrollPosition > infoTop) {
          setActiveSection('info');
        } else {
          setActiveSection('hero');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsLoading(false);
      setSubmitted(true);
      setAnimationKey(prev => prev + 1);
    }, 2000);
  };

  const handleEmergencyCall = () => {
    if (window.confirm('Call emergency services? (This is a simulation)')) {
      console.log('Emergency call initiated');
    }
  };

  const emergencyTypes = [
    { value: 'general', label: 'General Emergency', icon: '🚑', color: '#4A90E2' },
    { value: 'accident', label: 'Road Accident', icon: '🚗', color: '#F5A623' },
    { value: 'heart', label: 'Heart Attack/Stroke', icon: '❤️', color: '#D0021B' },
    { value: 'pregnancy', label: 'Pregnancy Emergency', icon: '👶', color: '#BD10E0' },
    { value: 'burn', label: 'Severe Burns', icon: '🔥', color: '#FF6B6B' },
    { value: 'other', label: 'Other', icon: '⚠️', color: '#7ED321' }
  ];

  const conditionTypes = [
    { value: 'stable', label: 'Stable - Conscious and breathing normally', icon: '✅', color: '#7ED321' },
    { value: 'serious', label: 'Serious - Conscious but in severe pain', icon: '⚠️', color: '#F5A623' },
    { value: 'critical', label: 'Critical - Unconscious or not breathing normally', icon: '🚨', color: '#D0021B' }
  ];

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
      padding: '0',
      position: 'relative',
      overflowX: 'hidden',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    },
    mainContent: {
      marginTop: '60px',
    },
    heroSection: {
      height: '70vh',
      minHeight: '500px',
      background: 'linear-gradient(135deg, rgba(229, 57, 53, 0.9) 0%, rgba(244, 67, 54, 0.9) 100%)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      textAlign: 'center',
      color: 'white',
      maxWidth: '800px',
      animation: 'slideUp 1s ease-out'
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: '800',
      marginBottom: '20px',
      textShadow: '0 2px 10px rgba(0,0,0,0.2)'
    },
    heroSubtitle: {
      fontSize: '1.3rem',
      opacity: 0.9,
      marginBottom: '40px',
      fontWeight: '300'
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '40px',
      left: '50%',
      transform: 'translateX(-50%)',
      animation: 'bounce 2s infinite'
    },
    scrollArrow: {
      width: '30px',
      height: '50px',
      border: '2px solid rgba(255,255,255,0.5)',
      borderRadius: '15px',
      position: 'relative'
    },
    scrollDot: {
      width: '6px',
      height: '6px',
      background: 'white',
      borderRadius: '50%',
      position: 'absolute',
      top: '10px',
      left: '50%',
      transform: 'translateX(-50%)',
      animation: 'scrollPulse 2s infinite'
    },
    contentWrapper: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '60px 40px',
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '60px'
    },
    infoCard: {
      background: 'white',
      borderRadius: '24px',
      padding: '50px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
      position: 'relative',
      overflow: 'hidden',
      border: '1px solid rgba(0,0,0,0.05)',
      transform: 'translateY(30px)',
      opacity: 0,
      animation: activeSection === 'info' ? 'cardAppear 0.8s ease-out forwards 0.3s' : 'none'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      marginBottom: '40px'
    },
    cardIcon: {
      fontSize: '3rem',
      animation: 'pulse 3s infinite'
    },
    cardTitle: {
      color: '#1e293b',
      fontSize: '2.2rem',
      fontWeight: '700',
      margin: 0
    },
    emergencyGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '25px',
      marginBottom: '50px'
    },
    emergencyItem: {
      background: '#f8fafc',
      padding: '25px',
      borderRadius: '16px',
      borderLeft: '4px solid',
      transition: 'all 0.3s ease',
      animation: 'fadeInLeft 0.5s ease-out both',
      cursor: 'pointer'
    },
    emergencyIcon: {
      fontSize: '2rem',
      marginBottom: '15px'
    },
    emergencyItemTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: '10px'
    },
    emergencyContactCard: {
      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
      borderRadius: '20px',
      padding: '40px',
      textAlign: 'center',
      border: '2px dashed #f59e0b',
      animation: 'pulse 4s infinite'
    },
    contactTitle: {
      color: '#92400e',
      fontSize: '1.8rem',
      fontWeight: '700',
      marginBottom: '20px'
    },
    contactNumber: {
      fontSize: '2.5rem',
      fontWeight: '800',
      color: '#dc2626',
      textDecoration: 'none',
      display: 'inline-block',
      padding: '10px 30px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 30px rgba(220, 38, 38, 0.2)',
      transition: 'all 0.3s ease',
      animation: 'emergencyPulse 1.5s infinite'
    },
    formCard: {
      background: 'white',
      borderRadius: '24px',
      padding: '50px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
      position: 'relative',
      overflow: 'hidden',
      border: '1px solid rgba(0,0,0,0.05)',
      transform: 'translateY(30px)',
      opacity: 0,
      animation: activeSection === 'form' ? 'cardAppear 0.8s ease-out forwards 0.5s' : 'none'
    },
    formHeader: {
      marginBottom: '50px'
    },
    formTitle: {
      color: '#dc2626',
      fontSize: '2.2rem',
      fontWeight: '700',
      marginBottom: '15px'
    },
    formSubtitle: {
      color: '#64748b',
      fontSize: '1.1rem',
      maxWidth: '600px'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px',
      marginBottom: '40px'
    },
    formGroup: {
      position: 'relative'
    },
    formLabel: {
      display: 'block',
      marginBottom: '12px',
      color: '#334155',
      fontWeight: '600',
      fontSize: '0.95rem',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    formInput: {
      width: '100%',
      padding: '18px 20px',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '1rem',
      background: '#f8fafc',
      transition: 'all 0.3s ease',
      outline: 'none'
    },
    selectContainer: {
      position: 'relative'
    },
    select: {
      width: '100%',
      padding: '18px 20px',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '1rem',
      background: '#f8fafc',
      appearance: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      outline: 'none'
    },
    selectArrow: {
      position: 'absolute',
      right: '20px',
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      fontSize: '1.2rem',
      color: '#64748b'
    },
    radioGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '15px',
      marginTop: '10px'
    },
    radioCard: {
      padding: '25px',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      background: '#f8fafc',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    },
    radioIcon: {
      fontSize: '2.5rem',
      marginBottom: '15px',
      transition: 'all 0.3s ease'
    },
    radioLabel: {
      fontWeight: '600',
      color: '#334155',
      fontSize: '1rem'
    },
    textArea: {
      width: '100%',
      padding: '20px',
      border: '2px solid #e2e8f0',
      borderRadius: '14px',
      fontSize: '1rem',
      background: '#f8fafc',
      minHeight: '150px',
      resize: 'vertical',
      fontFamily: 'inherit',
      transition: 'all 0.3s ease',
      outline: 'none'
    },
    formActions: {
      marginTop: '50px'
    },
    submitButton: {
      width: '100%',
      padding: '22px',
      background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '14px',
      fontSize: '1.1rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '15px',
      position: 'relative',
      overflow: 'hidden'
    },
    buttonSpinner: {
      width: '24px',
      height: '24px',
      border: '3px solid rgba(255, 255, 255, 0.3)',
      borderRadius: '50%',
      borderTopColor: 'white',
      animation: 'spin 1s infinite linear'
    },
    privacyNote: {
      marginTop: '30px',
      padding: '25px',
      background: '#f0f9ff',
      borderRadius: '14px',
      border: '2px solid #e0f2fe',
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    },
    privacyIcon: {
      fontSize: '2rem',
      color: '#0369a1',
      animation: 'lock 3s infinite'
    },
    emergencyFab: {
      position: 'fixed',
      bottom: '40px',
      right: '40px',
      zIndex: 1000
    },
    fabButton: {
      padding: '18px 28px',
      background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '50px',
      fontWeight: '700',
      fontSize: '1rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      boxShadow: '0 10px 30px rgba(220, 38, 38, 0.3)',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    },
    fabPulse: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '100%',
      height: '100%',
      background: 'rgba(220, 38, 38, 0.2)',
      borderRadius: '50px',
      animation: 'fabPulse 2s infinite'
    },
    fabIcon: {
      fontSize: '1.5rem',
      animation: 'shake 0.5s infinite'
    },
    keyframes: `
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(50px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes cardAppear {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
          transform: translateY(0) translateX(-50%);
        }
        40% {
          transform: translateY(-20px) translateX(-50%);
        }
        60% {
          transform: translateY(-10px) translateX(-50%);
        }
      }
      @keyframes scrollPulse {
        0% {
          transform: translateY(0) translateX(-50%);
          opacity: 1;
        }
        100% {
          transform: translateY(30px) translateX(-50%);
          opacity: 0;
        }
      }
      @keyframes pulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.05);
        }
      }
      @keyframes fadeInLeft {
        from {
          opacity: 0;
          transform: translateX(-20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes emergencyPulse {
        0%, 100% {
          transform: scale(1);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.2);
        }
        50% {
          transform: scale(1.05);
          box-shadow: 0 15px 40px rgba(220, 38, 38, 0.3);
        }
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes lock {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.1);
        }
      }
      @keyframes fabPulse {
        0% {
          transform: translate(-50%, -50%) scale(1);
          opacity: 0.3;
        }
        100% {
          transform: translate(-50%, -50%) scale(1.5);
          opacity: 0;
        }
      }
      @keyframes shake {
        0%, 100% {
          transform: rotate(0deg);
        }
        25% {
          transform: rotate(-5deg);
        }
        75% {
          transform: rotate(5deg);
        }
      }
      @keyframes float {
        0%, 100% {
          transform: translateY(0) rotate(0deg);
        }
        50% {
          transform: translateY(-20px) rotate(180deg);
        }
      }
    `
  };

  const getEmergencyItemStyle = (color) => ({
    ...styles.emergencyItem,
    borderLeftColor: color,
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 15px 40px rgba(0, 0, 0, 0.12)',
      background: 'white'
    }
  });

  const getRadioCardStyle = (color, isSelected) => ({
    ...styles.radioCard,
    borderColor: isSelected ? color : '#e2e8f0',
    background: isSelected ? `${color}10` : '#f8fafc',
    transform: isSelected ? 'translateY(-3px)' : 'none',
    boxShadow: isSelected ? `0 10px 30px ${color}20` : 'none'
  });

  if (submitted) {
    return (
      <>
        <Navigation />
        <style>{styles.keyframes}</style>
        <div style={styles.container}>
          <div style={styles.mainContent}>
            <div key={animationKey} style={{...styles.formCard, opacity: 1, transform: 'translateY(0)'}}>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '6rem', marginBottom: '30px', animation: 'float 3s infinite'}}>
                  🚑
                </div>
                <h2 style={{...styles.formTitle, color: '#16a34a'}}>Ambulance Request Confirmed!</h2>
                <p style={{...styles.formSubtitle, textAlign: 'center', marginBottom: '40px'}}>
                  Our nearest emergency unit is on its way to your location.
                </p>
                
                <div style={{...styles.emergencyGrid, marginBottom: '50px'}}>
                  {[
                    { title: 'Estimated Arrival', value: '8-12 minutes', icon: '⏱️' },
                    { title: 'Ambulance ID', value: 'AMB-7823', icon: '🚑' },
                    { title: 'Response Time', value: '2 minutes', icon: '⚡' }
                  ].map((item, index) => (
                    <div key={index} style={getEmergencyItemStyle('#16a34a')}>
                      <div style={styles.emergencyIcon}>{item.icon}</div>
                      <div style={styles.emergencyItemTitle}>{item.title}</div>
                      <div style={{fontSize: '1.5rem', fontWeight: '700', color: '#16a34a'}}>{item.value}</div>
                    </div>
                  ))}
                </div>
                
                <button 
                  style={{...styles.submitButton, background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)'}}
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      location: '',
                      emergencyType: 'general',
                      patientCondition: 'stable',
                      notes: ''
                    });
                  }}
                >
                  Make Another Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <style>{styles.keyframes}</style>
      <div style={styles.container}>
        <div style={styles.mainContent}>
          {/* Hero Section */}
          <div ref={heroRef} style={styles.heroSection}>
            <div style={styles.heroContent}>
              <h1 style={styles.heroTitle}>Emergency Medical Response</h1>
              <p style={styles.heroSubtitle}>
                Fast, reliable ambulance service when every second counts.
                Our trained medical teams are ready to assist you 24/7.
              </p>
              <div style={styles.scrollIndicator}>
                <div style={styles.scrollArrow}>
                  <div style={styles.scrollDot}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div style={styles.contentWrapper}>
            {/* Information Section */}
            <div ref={infoRef} style={styles.infoCard}>
              <div style={styles.cardHeader}>
                <div style={styles.cardIcon}>⚠️</div>
                <h2 style={styles.cardTitle}>When to Request Emergency Assistance</h2>
              </div>
              
              <div style={styles.emergencyGrid}>
                {[
                  { icon: '❤️', title: 'Cardiac Emergency', desc: 'Chest pain, heart attack symptoms', color: '#D0021B' },
                  { icon: '🧠', title: 'Neurological Emergency', desc: 'Stroke symptoms, seizures', color: '#4A90E2' },
                  { icon: '🩸', title: 'Trauma & Bleeding', desc: 'Severe injuries, uncontrolled bleeding', color: '#F5A623' },
                  { icon: '😵', title: 'Loss of Consciousness', desc: 'Fainting, unresponsiveness', color: '#9013FE' },
                  { icon: '🔥', title: 'Severe Burns', desc: 'Chemical or electrical burns', color: '#FF6B6B' },
                  { icon: '👶', title: 'Pregnancy Emergency', desc: 'Labor complications, severe pain', color: '#BD10E0' }
                ].map((item, index) => (
                  <div 
                    key={index} 
                    style={getEmergencyItemStyle(item.color)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={styles.emergencyIcon}>{item.icon}</div>
                    <div style={styles.emergencyItemTitle}>{item.title}</div>
                    <div style={{color: '#64748b', fontSize: '0.95rem'}}>{item.desc}</div>
                  </div>
                ))}
              </div>

              <div style={styles.emergencyContactCard}>
                <h3 style={styles.contactTitle}>Immediate Life-Threatening Emergency?</h3>
                <a 
                  href="tel:112" 
                  style={styles.contactNumber}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.08)';
                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(220, 38, 38, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(220, 38, 38, 0.2)';
                  }}
                >
                  Call Now: 112 / 911
                </a>
                <p style={{marginTop: '20px', color: '#92400e', opacity: 0.8}}>
                  For immediate assistance, call emergency services directly
                </p>
              </div>
            </div>

            {/* Form Section */}
            <form ref={formRef} style={styles.formCard} onSubmit={handleSubmit}>
              <div style={styles.formHeader}>
                <h2 style={styles.formTitle}>Request Ambulance Service</h2>
                <p style={styles.formSubtitle}>
                  Fill in the details below to dispatch the nearest available ambulance to your location.
                  All information is kept confidential and used only for emergency response.
                </p>
              </div>

              <div style={styles.formGrid}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel} htmlFor="name">
                    Patient Full Name
                  </label>
                  <input
                    style={styles.formInput}
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter patient's full name"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#dc2626'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel} htmlFor="phone">
                    Contact Phone Number
                  </label>
                  <input
                    style={styles.formInput}
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter your phone number"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#dc2626'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel} htmlFor="location">
                    Pickup Location Address
                  </label>
                  <input
                    style={styles.formInput}
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="Enter complete address"
                    onFocus={(e) => e.currentTarget.style.borderColor = '#dc2626'}
                    onBlur={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.formLabel} htmlFor="emergencyType">
                    Type of Emergency
                  </label>
                  <div style={styles.selectContainer}>
                    <select
                      style={styles.select}
                      id="emergencyType"
                      name="emergencyType"
                      value={formData.emergencyType}
                      onChange={handleChange}
                      required
                      onFocus={(e) => e.currentTarget.style.borderColor = '#dc2626'}
                      onBlur={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                    >
                      {emergencyTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.icon} {type.label}
                        </option>
                      ))}
                    </select>
                    <div style={styles.selectArrow}>▼</div>
                  </div>
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.formLabel}>
                  Patient Condition
                </label>
                <div style={styles.radioGrid}>
                  {conditionTypes.map(condition => {
                    const isSelected = formData.patientCondition === condition.value;
                    return (
                      <div 
                        key={condition.value}
                        style={getRadioCardStyle(condition.color, isSelected)}
                        onClick={() => handleChange({ target: { name: 'patientCondition', value: condition.value } })}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                          }
                        }}
                      >
                        <div 
                          style={{
                            ...styles.radioIcon,
                            transform: isSelected ? 'scale(1.2)' : 'scale(1)',
                            color: condition.color
                          }}
                        >
                          {condition.icon}
                        </div>
                        <div style={styles.radioLabel}>{condition.label}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.formLabel} htmlFor="notes">
                  Additional Information (Optional)
                </label>
                <textarea
                  style={styles.textArea}
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Provide any additional details that may assist our medical team (e.g., age, medical conditions, medications, access instructions)"
                  onFocus={(e) => e.currentTarget.style.borderColor = '#dc2626'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
                />
              </div>

              <div style={styles.formActions}>
                <button 
                  type="submit" 
                  style={{
                    ...styles.submitButton,
                    ...(isLoading && { background: '#94a3b8', cursor: 'not-allowed' })
                  }} 
                  disabled={isLoading}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(220, 38, 38, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(220, 38, 38, 0.3)';
                    }
                  }}
                >
                  {isLoading ? (
                    <>
                      <div style={styles.buttonSpinner}></div>
                      Processing Request...
                    </>
                  ) : (
                    <>
                      🚑 Dispatch Ambulance Now
                    </>
                  )}
                </button>

                <div style={styles.privacyNote}>
                  <div style={styles.privacyIcon}>🔒</div>
                  <div>
                    <p style={{margin: 0, color: '#0c4a6e', fontWeight: '600'}}>Your Privacy is Protected</p>
                    <p style={{margin: '5px 0 0 0', color: '#64748b', fontSize: '0.95rem'}}>
                      All information is encrypted and used solely for emergency response purposes.
                      We follow strict medical confidentiality protocols.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Emergency FAB */}
          <div style={styles.emergencyFab}>
            <button 
              style={styles.fabButton}
              onClick={handleEmergencyCall}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(220, 38, 38, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(220, 38, 38, 0.3)';
              }}
            >
              <div style={styles.fabPulse}></div>
              <span style={styles.fabIcon}>📞</span>
              Emergency Call
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AmbulanceBooking;