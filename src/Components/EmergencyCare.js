// EmergencyCare.js
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaAmbulance, 
  FaUserMd, 
  FaHeartbeat, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaClock, 
  FaEnvelope, 
  FaUser,
  FaStethoscope,
  FaShieldAlt,
  FaBell,
  FaPaperPlane
} from 'react-icons/fa';
import { MdEmergency, MdLocalHospital, MdArrowForward } from 'react-icons/md';
import { GiHeartBeats, GiHospitalCross } from 'react-icons/gi';
import Navigation from './Navigation';
import styled, { keyframes, css } from 'styled-components';

// Animations
const pulse = keyframes`
  0%, 100% { 
    transform: scale(1); 
    opacity: 0.1; 
  }
  50% { 
    transform: scale(1.1); 
    opacity: 0.3; 
  }
`;

const heartbeat = keyframes`
  0%, 100% { 
    transform: scale(1); 
  }
  50% { 
    transform: scale(1.1); 
  }
`;

const blink = keyframes`
  0%, 100% { 
    opacity: 1; 
  }
  50% { 
    opacity: 0.5; 
  }
`;

const alertPulse = keyframes`
  0%, 100% { 
    opacity: 1; 
  }
  50% { 
    opacity: 0.9; 
  }
`;

const ring = keyframes`
  0%, 100% { 
    transform: rotate(0); 
  }
  10%, 30%, 50%, 70%, 90% { 
    transform: rotate(-10deg); 
  }
  20%, 40%, 60%, 80% { 
    transform: rotate(10deg); 
  }
`;

const slideIn = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(30px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
`;

const fadeUp = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(40px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
`;

const slideUp = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(40px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
`;

// Colors
const colors = {
  primaryRed: '#e63946',
  darkRed: '#c1121f',
  lightRed: '#ff6b6b',
  emergencyRed: '#ff4757',
  blue: '#1d3557',
  lightBlue: '#457b9d',
  white: '#ffffff',
  lightGray: '#f8f9fa',
  gray: '#adb5bd',
  darkGray: '#495057'
};

// Main Container
const EmergencyCareContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

// Hero Header
const EmergencyHeader = styled.div`
  position: relative;
  background: linear-gradient(135deg, ${colors.blue} 0%, ${colors.lightBlue} 100%);
  border-radius: 20px;
  padding: 60px 40px;
  margin-bottom: 60px;
  overflow: hidden;
  opacity: ${props => props.isVisible ? 1 : 0};
  transform: translateY(${props => props.isVisible ? '0' : '30px'});
  transition: opacity 0.8s ease, transform 0.8s ease;
  animation: ${props => props.isVisible ? css`${slideIn} 0.8s ease` : 'none'};

  @media (max-width: 768px) {
    padding: 40px 20px;
  }

  @media (max-width: 480px) {
    padding: 30px 15px;
  }
`;

const HeaderBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

const PulseCircle = styled.div`
  position: absolute;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: ${pulse} 4s ease-in-out infinite;
  animation-delay: ${props => props.delay || '0s'};

  &:nth-child(1) {
    width: 300px;
    height: 300px;
    top: -150px;
    right: -150px;
  }

  &:nth-child(2) {
    width: 200px;
    height: 200px;
    bottom: -100px;
    left: -100px;
  }

  &:nth-child(3) {
    width: 150px;
    height: 150px;
    top: 50%;
    right: 50%;
  }
`;

const HeaderContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
  color: ${colors.white};
`;

const HeaderIconContainer = styled.div`
  position: relative;
  display: inline-block;
  margin-bottom: 20px;
`;

const HeaderIcon = styled(MdEmergency)`
  font-size: 4rem;
  color: ${colors.white};
  animation: ${heartbeat} 1.5s ease-in-out infinite;
`;

const HeaderIconSecondary = styled(GiHospitalCross)`
  position: absolute;
  font-size: 2rem;
  color: ${colors.lightRed};
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
`;

const MainTitle = styled.h1`
  font-size: 3.2rem;
  margin-bottom: 15px;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Highlight = styled.span`
  color: ${colors.lightRed};
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

const EmergencySubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 40px;
  opacity: 0.9;
`;

const Blink = styled.span`
  color: ${colors.lightRed};
  animation: ${blink} 2s infinite;
  margin-left: 10px;
`;

const EmergencyStats = styled.div`
  display: flex;
  justify-content: center;
  gap: 50px;
  margin-top: 40px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 30px;
  }
`;

const Stat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

const StatIcon = styled.div`
  font-size: 2rem;
  color: ${colors.lightRed};
`;

const StatNumber = styled.span`
  font-size: 2rem;
  font-weight: 700;
`;

const StatLabel = styled.span`
  font-size: 0.9rem;
  opacity: 0.8;
`;

// Section Titles
const SectionTitle = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const SectionHeading = styled.h2`
  font-size: 2.5rem;
  color: ${colors.blue};
  margin-bottom: 10px;

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const SectionSubtitle = styled.p`
  color: ${colors.darkGray};
  font-size: 1.1rem;
`;

// Cards Section
const EmergencyContent = styled.div`
  margin-bottom: 80px;
  opacity: ${props => props.isVisible ? 1 : 0};
  transform: translateY(${props => props.isVisible ? '0' : '40px'});
  transition: opacity 0.8s ease, transform 0.8s ease;
  animation: ${props => props.isVisible ? css`${fadeUp} 0.8s ease` : 'none'};
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const EmergencyCard = styled.div`
  background: ${colors.white};
  border-radius: 15px;
  padding: 40px 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: linear-gradient(90deg, ${colors.primaryRed}, ${colors.lightRed});
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }
`;

const CardIconContainer = styled.div`
  position: relative;
  margin-bottom: 25px;
`;

const CardIcon = styled.div`
  font-size: 3rem;
  color: ${colors.primaryRed};
  position: relative;
  z-index: 2;
`;

const CardIconBg = styled.div`
  position: absolute;
  top: -20px;
  left: -20px;
  width: 80px;
  height: 80px;
  background: rgba(230, 57, 70, 0.1);
  border-radius: 50%;
  z-index: 1;
`;

const CardContent = styled.div``;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  color: ${colors.blue};
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const CardNumber = styled.span`
  color: ${colors.primaryRed};
  font-weight: 700;
  font-size: 1.2rem;
`;

const CardFeatures = styled.ul`
  list-style: none;
  margin: 20px 0;
`;

const CardFeature = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  color: ${colors.darkGray};
`;

const FeatureIcon = styled.span`
  color: ${colors.primaryRed};
  font-size: 0.9rem;
`;

const EmergencyBtn = styled.button`
  background: linear-gradient(135deg, ${colors.primaryRed}, ${colors.darkRed});
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  font-size: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(230, 57, 70, 0.3);
  }
`;

const BtnIcon = styled.span`
  font-size: 1.2rem;
  transition: transform 0.3s ease;

  ${EmergencyBtn}:hover & {
    transform: translateX(5px);
  }
`;

// Contact Section
const EmergencyContactSection = styled.div`
  opacity: ${props => props.isVisible ? 1 : 0};
  transform: translateY(${props => props.isVisible ? '0' : '40px'});
  transition: opacity 0.8s ease, transform 0.8s ease;
  animation: ${props => props.isVisible ? css`${slideUp} 0.8s ease` : 'none'};
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const EmergencyContactInfo = styled.div`
  background: ${colors.white};
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

const ContactHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const ContactMainIcon = styled(MdLocalHospital)`
  font-size: 3rem;
  color: ${colors.primaryRed};
  margin-bottom: 20px;
`;

const ContactAlert = styled.p`
  color: ${colors.emergencyRed};
  font-weight: 600;
  background: rgba(255, 71, 87, 0.1);
  padding: 10px 20px;
  border-radius: 10px;
  margin-top: 10px;
  border-left: 4px solid ${colors.emergencyRed};
`;

const ContactInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 25px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 15px;
`;

const ContactIconContainer = styled.div`
  width: 50px;
  height: 50px;
  background: rgba(230, 57, 70, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ContactIcon = styled.span`
  color: ${colors.primaryRed};
  font-size: 1.2rem;
`;

const ContactDetails = styled.div``;

const ContactDetailHeading = styled.h4`
  color: ${colors.blue};
  margin-bottom: 5px;
  font-size: 1rem;
`;

const ContactValue = styled.p`
  color: ${colors.darkGray};
  font-weight: 600;
  margin-bottom: 3px;
`;

const ContactLabel = styled.span`
  color: ${colors.gray};
  font-size: 0.85rem;
`;

// Form Styles
const EmergencyContactForm = styled.div`
  background: ${colors.white};
  border-radius: 15px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

const FormHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const FormMainIcon = styled(FaEnvelope)`
  font-size: 3rem;
  color: ${colors.primaryRed};
  margin-bottom: 20px;
`;

const FormSubtitle = styled.p`
  color: ${colors.darkGray};
  margin-top: 5px;
`;

const NeatForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 25px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  position: relative;
`;

const FormLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
  color: ${colors.blue};
  font-weight: 600;
`;

const InputIcon = styled.span`
  color: ${colors.primaryRed};
`;

const LabelText = styled.span``;

const InputContainer = styled.div`
  position: relative;
`;

const FormInput = styled.input`
  width: 100%;
  padding: 15px 15px 15px 45px;
  border: 2px solid #e9ecef;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: ${colors.lightGray};

  &:focus {
    outline: none;
    border-color: ${colors.primaryRed};
    background: ${colors.white};
  }
`;

const InputUnderline = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, ${colors.primaryRed}, ${colors.lightRed});
  transform: scaleX(0);
  transition: transform 0.3s ease;

  ${FormInput}:focus + & {
    transform: scaleX(1);
  }
`;

const TextareaContainer = styled.div`
  position: relative;
`;

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 15px;
  border: 2px solid #e9ecef;
  border-radius: 10px;
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;
  background: ${colors.lightGray};
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${colors.primaryRed};
    background: ${colors.white};
  }
`;

const TextareaUnderline = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, ${colors.primaryRed}, ${colors.lightRed});
  transform: scaleX(0);
  transition: transform 0.3s ease;

  ${FormTextarea}:focus + & {
    transform: scaleX(1);
  }
`;

const FormFooter = styled.div`
  text-align: center;
`;

const SubmitBtn = styled.button`
  position: relative;
  background: linear-gradient(135deg, ${colors.blue}, ${colors.lightBlue});
  color: white;
  border: none;
  padding: 18px 40px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(29, 53, 87, 0.3);
  }
`;

const SubmitIcon = styled.span`
  font-size: 1.2rem;
  transition: transform 0.3s ease;

  ${SubmitBtn}:hover & {
    transform: translateX(5px);
  }
`;

const BtnGlow = styled.span`
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;

  ${SubmitBtn}:hover & {
    left: 100%;
  }
`;

const FormNote = styled.p`
  color: ${colors.gray};
  font-size: 0.9rem;
  margin-top: 15px;
`;

// Emergency Alert Banner
const EmergencyAlert = styled.div`
  background: linear-gradient(90deg, ${colors.emergencyRed}, #ff6b6b);
  color: white;
  padding: 20px;
  border-radius: 10px;
  margin-top: 50px;
  animation: ${alertPulse} 3s ease-in-out infinite;
`;

const AlertContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
`;

const AlertIcon = styled(FaBell)`
  font-size: 1.5rem;
  animation: ${ring} 2s ease-in-out infinite;
`;

const AlertText = styled.span`
  font-weight: 600;
`;

// Main Component
export default function EmergencyCare() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isVisible, setIsVisible] = useState({
    header: false,
    cards: false,
    contact: false
  });

  const headerRef = useRef(null);
  const cardsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const observers = [];
    
    const createObserver = (ref, key) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [key]: true }));
          }
        },
        { threshold: 0.1 }
      );
      
      if (ref.current) {
        observer.observe(ref.current);
        observers.push(observer);
      }
      
      return observer;
    };

    createObserver(headerRef, 'header');
    createObserver(cardsRef, 'cards');
    createObserver(contactRef, 'contact');

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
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
    alert(`Thank you, ${formData.name}. Your emergency contact form has been submitted. We'll respond immediately.`);
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <>
      <Navigation />
      <EmergencyCareContainer>
        {/* Hero Section with Animation */}
        <EmergencyHeader ref={headerRef} isVisible={isVisible.header}>
          <HeaderBackground>
            <PulseCircle />
            <PulseCircle delay="1s" />
            <PulseCircle delay="2s" />
          </HeaderBackground>
          <HeaderContent>
            <HeaderIconContainer>
              <HeaderIcon />
              <HeaderIconSecondary />
            </HeaderIconContainer>
            <MainTitle>
              <Highlight>24/7</Highlight> Emergency Care Services
            </MainTitle>
            <EmergencySubtitle>
              Immediate medical attention when you need it most. 
              <Blink> Available Now</Blink>
            </EmergencySubtitle>
            <EmergencyStats>
              <Stat>
                <StatIcon><FaShieldAlt /></StatIcon>
                <StatNumber>15 min</StatNumber>
                <StatLabel>Avg. Response Time</StatLabel>
              </Stat>
              <Stat>
                <StatIcon><FaStethoscope /></StatIcon>
                <StatNumber>50+</StatNumber>
                <StatLabel>Specialists</StatLabel>
              </Stat>
              <Stat>
                <StatIcon><GiHeartBeats /></StatIcon>
                <StatNumber>99%</StatNumber>
                <StatLabel>Success Rate</StatLabel>
              </Stat>
            </EmergencyStats>
          </HeaderContent>
        </EmergencyHeader>

        {/* Emergency Cards Section */}
        <EmergencyContent ref={cardsRef} isVisible={isVisible.cards}>
          <SectionTitle>
            <SectionHeading>Our Emergency Services</SectionHeading>
            <SectionSubtitle>Comprehensive care for all emergencies</SectionSubtitle>
          </SectionTitle>

          <CardsGrid>
            <EmergencyCard>
              <CardIconContainer>
                <CardIcon><FaAmbulance /></CardIcon>
                <CardIconBg />
              </CardIconContainer>
              <CardContent>
                <CardTitle>
                  <CardNumber>01</CardNumber>
                  Emergency Ambulance
                </CardTitle>
                <p>Fully-equipped ambulances with trained paramedics available round the clock for rapid response.</p>
                <CardFeatures>
                  <CardFeature>
                    <FeatureIcon><FaBell /></FeatureIcon>
                    Immediate Dispatch
                  </CardFeature>
                  <CardFeature>
                    <FeatureIcon><FaShieldAlt /></FeatureIcon>
                    Advanced Life Support
                  </CardFeature>
                  <CardFeature>
                    <FeatureIcon><FaClock /></FeatureIcon>
                    24/7 Availability
                  </CardFeature>
                </CardFeatures>
                <EmergencyBtn>
                  Call Now: 911
                  <BtnIcon><MdArrowForward /></BtnIcon>
                </EmergencyBtn>
              </CardContent>
            </EmergencyCard>

            <EmergencyCard>
              <CardIconContainer>
                <CardIcon><FaUserMd /></CardIcon>
                <CardIconBg />
              </CardIconContainer>
              <CardContent>
                <CardTitle>
                  <CardNumber>02</CardNumber>
                  Emergency Department
                </CardTitle>
                <p>Board-certified emergency physicians ready to handle all types of medical emergencies.</p>
                <CardFeatures>
                  <CardFeature>
                    <FeatureIcon><FaUserMd /></FeatureIcon>
                    Expert Physicians
                  </CardFeature>
                  <CardFeature>
                    <FeatureIcon><FaShieldAlt /></FeatureIcon>
                    State-of-the-art Equipment
                  </CardFeature>
                  <CardFeature>
                    <FeatureIcon><FaClock /></FeatureIcon>
                    No Wait Priority
                  </CardFeature>
                </CardFeatures>
                <EmergencyBtn>
                  Get Directions
                  <BtnIcon><MdArrowForward /></BtnIcon>
                </EmergencyBtn>
              </CardContent>
            </EmergencyCard>

            <EmergencyCard>
              <CardIconContainer>
                <CardIcon><FaHeartbeat /></CardIcon>
                <CardIconBg />
              </CardIconContainer>
              <CardContent>
                <CardTitle>
                  <CardNumber>03</CardNumber>
                  Cardiac Emergency
                </CardTitle>
                <p>Specialized cardiac care unit with 24/7 catheterization lab availability.</p>
                <CardFeatures>
                  <CardFeature>
                    <FeatureIcon><FaHeartbeat /></FeatureIcon>
                    Cardiac Monitoring
                  </CardFeature>
                  <CardFeature>
                    <FeatureIcon><FaShieldAlt /></FeatureIcon>
                    Cath Lab Ready
                  </CardFeature>
                  <CardFeature>
                    <FeatureIcon><FaClock /></FeatureIcon>
                    Immediate Intervention
                  </CardFeature>
                </CardFeatures>
                <EmergencyBtn>
                  Learn More
                  <BtnIcon><MdArrowForward /></BtnIcon>
                </EmergencyBtn>
              </CardContent>
            </EmergencyCard>
          </CardsGrid>
        </EmergencyContent>

        {/* Contact Section */}
        <EmergencyContactSection ref={contactRef} isVisible={isVisible.contact}>
          <SectionTitle>
            <SectionHeading>Contact Emergency Services</SectionHeading>
            <SectionSubtitle>Get in touch with us immediately</SectionSubtitle>
          </SectionTitle>

          <ContactGrid>
            <EmergencyContactInfo>
              <ContactHeader>
                <ContactMainIcon />
                <h3>Need Immediate Assistance?</h3>
                <ContactAlert>For life-threatening emergencies, call 911 immediately</ContactAlert>
              </ContactHeader>
              
              <ContactInfoGrid>
                <ContactItem>
                  <ContactIconContainer>
                    <ContactIcon><FaPhone /></ContactIcon>
                  </ContactIconContainer>
                  <ContactDetails>
                    <ContactDetailHeading>Emergency Hotline</ContactDetailHeading>
                    <ContactValue>1-800-EMERGENCY</ContactValue>
                    <ContactLabel>Available 24/7</ContactLabel>
                  </ContactDetails>
                </ContactItem>

                <ContactItem>
                  <ContactIconContainer>
                    <ContactIcon><FaMapMarkerAlt /></ContactIcon>
                  </ContactIconContainer>
                  <ContactDetails>
                    <ContactDetailHeading>Our Location</ContactDetailHeading>
                    <ContactValue>123 Medical Center Drive</ContactValue>
                    <ContactLabel>Emergency City, EC 12345</ContactLabel>
                  </ContactDetails>
                </ContactItem>

                <ContactItem>
                  <ContactIconContainer>
                    <ContactIcon><FaClock /></ContactIcon>
                  </ContactIconContainer>
                  <ContactDetails>
                    <ContactDetailHeading>Operating Hours</ContactDetailHeading>
                    <ContactValue>Always Open</ContactValue>
                    <ContactLabel>24 hours, 7 days a week</ContactLabel>
                  </ContactDetails>
                </ContactItem>

                <ContactItem>
                  <ContactIconContainer>
                    <ContactIcon><FaEnvelope /></ContactIcon>
                  </ContactIconContainer>
                  <ContactDetails>
                    <ContactDetailHeading>Email Support</ContactDetailHeading>
                    <ContactValue>emergency@medicalcenter.com</ContactValue>
                    <ContactLabel>Response within 30 minutes</ContactLabel>
                  </ContactDetails>
                </ContactItem>
              </ContactInfoGrid>
            </EmergencyContactInfo>

            {/* Contact Form */}
            <EmergencyContactForm>
              <FormHeader>
                <FormMainIcon />
                <h3>Send Us a Message</h3>
                <FormSubtitle>For non-emergency inquiries only</FormSubtitle>
              </FormHeader>

              <NeatForm onSubmit={handleSubmit}>
                <FormRow>
                  <FormGroup>
                    <FormLabel htmlFor="name">
                      <InputIcon><FaUser /></InputIcon>
                      <LabelText>Full Name</LabelText>
                    </FormLabel>
                    <InputContainer>
                      <FormInput
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                      />
                      <InputUnderline />
                    </InputContainer>
                  </FormGroup>

                  <FormGroup>
                    <FormLabel htmlFor="email">
                      <InputIcon><FaEnvelope /></InputIcon>
                      <LabelText>Email Address</LabelText>
                    </FormLabel>
                    <InputContainer>
                      <FormInput
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                      />
                      <InputUnderline />
                    </InputContainer>
                  </FormGroup>
                </FormRow>

                <FormRow>
                  <FormGroup>
                    <FormLabel htmlFor="phone">
                      <InputIcon><FaPhone /></InputIcon>
                      <LabelText>Phone Number</LabelText>
                    </FormLabel>
                    <InputContainer>
                      <FormInput
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        required
                      />
                      <InputUnderline />
                    </InputContainer>
                  </FormGroup>
                </FormRow>

                <FormGroup>
                  <FormLabel htmlFor="message">
                    <LabelText>Your Message</LabelText>
                  </FormLabel>
                  <TextareaContainer>
                    <FormTextarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please describe your concern..."
                      rows="4"
                      required
                    />
                    <TextareaUnderline />
                  </TextareaContainer>
                </FormGroup>

                <FormFooter>
                  <SubmitBtn type="submit">
                    <SubmitIcon><FaPaperPlane /></SubmitIcon>
                    Send Message
                    <BtnGlow />
                  </SubmitBtn>
                  <FormNote>
                    We'll respond to non-emergency messages within 2 hours
                  </FormNote>
                </FormFooter>
              </NeatForm>
            </EmergencyContactForm>
          </ContactGrid>
        </EmergencyContactSection>

        {/* Emergency Alert Banner */}
        <EmergencyAlert>
          <AlertContent>
            <AlertIcon />
            <AlertText>
              <strong>URGENT:</strong> For life-threatening emergencies, please call 911 or visit the nearest emergency department immediately.
            </AlertText>
          </AlertContent>
        </EmergencyAlert>
      </EmergencyCareContainer>
    </>
  );
}