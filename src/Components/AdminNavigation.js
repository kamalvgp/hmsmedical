import React from 'react';
import { FaHome, FaUserInjured, FaUserMd, FaCalendarCheck, FaFileMedical, FaFileInvoiceDollar, FaSignOutAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { sidebarStyle, navItemStyle, logoStyle, navLabelStyle } from '../Components/SharedStyles';
import logoImage from '../image/Red Simple Medical Health Logo.png'; // Add this import with your logo path
import NavLink from './NavLink';

export default function Navigation({ sidebarCollapsed, windowWidth, setSidebarCollapsed }) {
  return (
    <div style={{
        ...sidebarStyle,
        width: sidebarCollapsed ? '80px' : windowWidth < 768 ? '0' : '280px',
        background: 'linear-gradient(180deg, #3a4a8a 0%, #232f66 100%)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: windowWidth < 768 ? 'absolute' : 'relative',
        zIndex: 10,
        left: windowWidth < 768 && sidebarCollapsed ? '-100px' : '0',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>

        {/* Logo Section */}
        <div style={{
          padding: sidebarCollapsed ? '20px 10px' : '30px 20px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Link 
            to="/Adminhome" 
            style={{ 
              textDecoration: 'none', 
              color: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%'
            }}
          >
            {sidebarCollapsed ? (
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Logo Image for Collapsed State */}
                <img 
                  src={logoImage} 
                  alt="MediCare+ Logo" 
                  style={{
                    width: '32px',
                    height: '32px',
                    objectFit: 'contain',
                    filter: 'brightness(0) invert(1)'
                  }}
                />
              </div>
            ) : (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                padding: '12px 20px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Logo Container */}
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: '#fff',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                  position: 'relative',
                  overflow: 'hidden',
                  padding: '4px'
                }}>
                  {/* Logo Image */}
                  <img 
                    src={logoImage} 
                    alt="MediCare+ Logo" 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain'
                    }}
                  />
                </div>
                
                {/* Logo Text */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '2px'
                }}>
                  <span style={{
                    fontSize: '22px',
                    fontWeight: '800',
                    color: '#fff',
                    fontFamily: "'Segoe UI', sans-serif",
                    letterSpacing: '0.5px',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
                  }}>MediCare+</span>
                  <span style={{
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontWeight: '500',
                    letterSpacing: '1px'
                  }}>ADMIN PANEL</span>
                </div>
                
                {/* Background glow effect */}
                <div style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  right: '0',
                  bottom: '0',
                  background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                  pointerEvents: 'none'
                }} />
              </div>
            )}
          </Link>
        </div>

        {/* Navigation Items */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '8px',
          padding: '0 12px',
          flex: 1
        }}>
          <NavLink 
            to="/Adminhome" 
            icon={<FaHome />} 
            label="Dashboard" 
            active={true} 
            sidebarCollapsed={sidebarCollapsed} 
           
          />
          <NavLink 
            to="/Adminpatient" 
            icon={<FaUserInjured />} 
            label="Patients" 
            sidebarCollapsed={sidebarCollapsed}
           
            
          />
          <NavLink 
            to="/Admindoctor" 
            icon={<FaUserMd />} 
            label="Doctors" 
            sidebarCollapsed={sidebarCollapsed}
            hoverColor="#4a6fff"
           
          />
          <NavLink 
            to="/Adminappiontment" 
            icon={<FaCalendarCheck />} 
            label="Appointments" 
            sidebarCollapsed={sidebarCollapsed}
            hoverColor="#4a6fff"
            
          />
          <NavLink 
            to="/Adminmedical" 
            icon={<FaFileMedical />} 
            label="Medical Records" 
            sidebarCollapsed={sidebarCollapsed}
            
          
          />
          <NavLink 
            to="/Adminpay" 
            icon={<FaFileInvoiceDollar />} 
            label="Billing" 
            sidebarCollapsed={sidebarCollapsed}
          
          />
        </div>
        
        {/* Logout Section */}
        <div style={{ 
          marginTop: 'auto', 
          padding: '20px 12px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '0',
            left: '20px',
            right: '20px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)'
          }} />
          <NavLink 
            to="/Logout" 
            icon={<FaSignOutAlt />} 
            label="Logout" 
            sidebarCollapsed={sidebarCollapsed}
            hoverColor="#ff4757"
            hoverStyle={{
              transform: 'translateX(5px)',
              backgroundColor: 'rgba(255, 71, 87, 0.15)',
              borderLeft: '4px solid #ff4757'
            }}
            style={{
              backgroundColor: 'rgba(255, 71, 87, 0.1)',
              border: '1px solid rgba(255, 71, 87, 0.2)'
            }}
          />
        </div>
        
        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'radial-gradient(circle at 20% 80%, rgba(74, 111, 255, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: -1
        }} />
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'radial-gradient(circle at 80% 20%, rgba(42, 75, 204, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
          zIndex: -1
        }} />
      </div>
  );
}