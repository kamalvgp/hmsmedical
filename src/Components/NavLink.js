import React from 'react';
import { Link } from 'react-router-dom';
import { navItemStyle, navLabelStyle } from '../Components/SharedStyles';

export default function NavLink({ to, icon, label, active = false, sidebarCollapsed = false }) {
  return (
    <Link 
      to={to} 
      style={{ 
        textDecoration: 'none', 
        color: 'inherit',
        width: '100%',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    >
      <div style={{
        ...navItemStyle,
        backgroundColor: active ? '#ffffff20' : 'transparent',
        color: active ? '#fff' : '#ffffffaa',
        fontWeight: active ? '600' : 'normal',
        justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
        padding: sidebarCollapsed ? '12px 0' : '12px 16px',
        margin: '4px 0',
        borderRadius: '8px',
        transition: 'all 0.2s ease',
        ':hover': {
          backgroundColor: '#ffffff15',
          color: '#fff'
        }
      }}>
        <span style={{ 
          marginRight: sidebarCollapsed ? 0 : '12px', 
          fontSize: '18px',
          color: active ? '#fff' : '#ffffffcc'
        }}>
          {icon}
        </span>
        {!sidebarCollapsed && (
          <span style={{
            ...navLabelStyle,
            fontSize: '15px',
            transition: 'all 0.2s ease'
          }}>
            {label}
          </span>
        )}
      </div>
    </Link>
  );
}