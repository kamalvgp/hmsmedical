// SharedStyles.js
export const sidebarStyle = {
  width: '250px',
  backgroundColor: '#343a40',
  color: '#fff',
  padding: '20px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'start',
  transition: 'all 0.3s',
  '@media (max-width: 768px)': {
    width: '60px',
    alignItems: 'center',
    padding: '10px'
  }
};

export const navItemStyle = {
  display: 'flex',
  alignItems: 'center',
  marginBottom: '20px',
  cursor: 'pointer',
  padding: '8px 12px',
  borderRadius: '4px',
  width: '100%',
  transition: 'all 0.2s',
  '@media (max-width: 768px)': {
    justifyContent: 'center',
    marginBottom: '15px',
    padding: '8px'
  }
};

export const logoStyle = {
  fontSize: '24px',
  fontWeight: 'bold',
  marginBottom: '30px',
  alignSelf: 'center',
  '@media (max-width: 768px)': {
    marginBottom: '20px'
  }
};

export const mainContentStyle = {
  flex: 1,
  padding: '20px',
  backgroundColor: '#f5f7fa',
  overflowY: 'auto',
  '@media (max-width: 768px)': {
    padding: '15px'
  }
};

export const navLabelStyle = {
  fontSize: '16px',
  '@media (max-width: 768px)': {
    display: 'none'
  }
};