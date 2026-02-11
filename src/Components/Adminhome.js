import React from 'react';
import { FaBars, FaChartLine, FaProcedures, FaClinicMedical, FaNotesMedical, FaUserInjured, FaUserMd, FaCalendarCheck, FaFileMedical, FaFileInvoiceDollar } from 'react-icons/fa';
import { mainContentStyle } from '../Components/SharedStyles';
import AdminNavigation from '../Components/AdminNavigation'; // Updated import path
import '../image/Red Simple Medical Health Logo.png';


export default function Adminhome() {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [windowWidth, setWindowWidth] = React.useState(window.innerWidth);

  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-collapse sidebar on small screens
  React.useEffect(() => {
    if (windowWidth < 768) {
      setSidebarCollapsed(true);
    }
  }, [windowWidth]);

  // Sample data for charts and tables
  const appointmentData = [
    { day: 'Mon', value: 35 },
    { day: 'Tue', value: 45 },
    { day: 'Wed', value: 30 },
    { day: 'Thu', value: 50 },
    { day: 'Fri', value: 40 },
    { day: 'Sat', value: 20 },
    { day: 'Sun', value: 10 }
  ];

  const recentPatients = [
    { id: 1001, name: 'John Smith', lastVisit: '2023-05-15', status: 'Active' },
    { id: 1002, name: 'Emily Johnson', lastVisit: '2023-05-14', status: 'Active' },
    { id: 1003, name: 'Michael Brown', lastVisit: '2023-05-12', status: 'Follow-up' },
    { id: 1004, name: 'Sarah Davis', lastVisit: '2023-05-10', status: 'Active' },
    { id: 1005, name: 'Robert Wilson', lastVisit: '2023-05-08', status: 'Inactive' }
  ];

  const upcomingAppointments = [
    { id: 'A-1024', patient: 'John Smith', doctor: 'Dr. Anderson', time: 'Today, 10:30 AM' },
    { id: 'A-1025', patient: 'Maria Garcia', doctor: 'Dr. Lee', time: 'Today, 2:15 PM' },
    { id: 'A-1026', patient: 'David Miller', doctor: 'Dr. Patel', time: 'Tomorrow, 9:00 AM' },
    { id: 'A-1027', patient: 'Lisa Taylor', doctor: 'Dr. Wilson', time: 'Tomorrow, 11:45 AM' }
  ];

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      backgroundColor: '#f8f9fa',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      overflow: 'hidden'
    }}>
      {/* Sidebar - Using the AdminNavigation component */}
      <AdminNavigation 
        sidebarCollapsed={sidebarCollapsed}
        windowWidth={windowWidth}
        setSidebarCollapsed={setSidebarCollapsed}
      />

      {/* Main Content Area */}
      <div style={{
        ...mainContentStyle,
        flex: 1,
        padding: windowWidth < 768 ? '15px' : '30px',
        overflowY: 'auto',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        marginLeft: windowWidth < 768 && !sidebarCollapsed ? '280px' : '0',
        transition: 'margin-left 0.3s ease'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: windowWidth < 768 ? '20px' : '30px',
          padding: '15px 20px',
          backgroundColor: '#fff',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{
              background: 'linear-gradient(135deg, #3a4a8a 0%, #232f66 100%)',
              border: 'none',
              cursor: 'pointer',
              marginRight: '20px',
              fontSize: '18px',
              color: '#fff',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 5px rgba(58, 74, 138, 0.3)',
              transition: 'all 0.2s ease',
              ':hover': {
                transform: 'scale(1.05)'
              }
            }}
          >
            <FaBars />
          </button>
          <h2 style={{ 
            color: '#232f66', 
            margin: 0,
            fontSize: windowWidth < 768 ? '22px' : '28px',
            fontWeight: '700',
            background: 'linear-gradient(to right, #3a4a8a, #4a6cc9)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            flex: 1,
            minWidth: '200px'
          }}>
            Admin Dashboard
          </h2>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: '#f0f4ff',
            padding: '8px 15px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#3a4a8a'
          }}>
            <div style={{
              width: '10px',
              height: '10px',
              backgroundColor: '#4CAF50',
              borderRadius: '50%'
            }}></div>
            System Status: Operational
          </div>
        </div>
        
        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: windowWidth < 600 ? '1fr' : windowWidth < 900 ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {[
            { title: 'Total Patients', value: '1,248', color: '#4e73df', icon: <FaUserInjured />, trend: 'up', change: '12%' },
            { title: 'Active Doctors', value: '56', color: '#1cc88a', icon: <FaUserMd />, trend: 'up', change: '5%' },
            { title: 'Appointments', value: '324', color: '#36b9cc', icon: <FaCalendarCheck />, trend: 'down', change: '3%' },
            { title: 'Revenue', value: '$48,250', color: '#f6c23e', icon: <FaFileInvoiceDollar />, trend: 'up', change: '18%' },
            { title: 'Procedures', value: '782', color: '#e74a3b', icon: <FaProcedures />, trend: 'up', change: '7%' },
            { title: 'Departments', value: '12', color: '#6f42c1', icon: <FaClinicMedical />, trend: 'stable', change: '0%' },
            { title: 'Prescriptions', value: '1,045', color: '#20c9a6', icon: <FaNotesMedical />, trend: 'up', change: '9%' },
            { title: 'Avg. Wait Time', value: '15 min', color: '#fd7e14', icon: <FaCalendarCheck />, trend: 'down', change: '10%' }
          ].map((card, index) => (
            <div key={index} style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              borderLeft: `5px solid ${card.color}`,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              ':hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)'
              }
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start'
              }}>
                <div>
                  <div style={{
                    color: '#5a5c69',
                    fontSize: '14px',
                    fontWeight: '600',
                    marginBottom: '5px'
                  }}>
                    {card.title}
                  </div>
                  <div style={{
                    color: '#2e3a59',
                    fontSize: '24px',
                    fontWeight: '700',
                    margin: '10px 0'
                  }}>
                    {card.value}
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '12px',
                    color: card.trend === 'up' ? '#1cc88a' : card.trend === 'down' ? '#e74a3b' : '#5a5c69',
                    fontWeight: '600'
                  }}>
                    {card.trend === 'up' ? '↑' : card.trend === 'down' ? '↓' : '→'} {card.change} {card.trend === 'stable' ? '' : 'from last month'}
                  </div>
                </div>
                <div style={{
                  backgroundColor: `${card.color}20`,
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: card.color,
                  fontSize: '18px'
                }}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Charts and Tables Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: windowWidth < 1200 ? '1fr' : '1fr 1fr',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {/* Appointments Chart */}
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '25px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              color: '#232f66',
              marginTop: '0',
              marginBottom: '20px',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <FaChartLine /> Weekly Appointments
            </h3>
            <div style={{ height: '250px', position: 'relative' }}>
              {/* This would be replaced with an actual chart component */}
              <div style={{
                display: 'flex',
                height: '100%',
                alignItems: 'flex-end',
                gap: '10px',
                paddingTop: '20px'
              }}>
                {appointmentData.map((item, index) => (
                  <div key={index} style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%'
                  }}>
                    <div style={{
                      width: '100%',
                      height: `${(item.value / 60) * 100}%`,
                      backgroundColor: '#3a4a8a',
                      borderRadius: '6px 6px 0 0',
                      position: 'relative',
                      transition: 'height 0.5s ease',
                      ':hover': {
                        backgroundColor: '#4a6cc9'
                      }
                    }}>
                      <div style={{
                        position: 'absolute',
                        top: '-25px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: '#2e3a59',
                        color: '#fff',
                        padding: '3px 8px',
                        borderRadius: '12px',
                        fontSize: '10px',
                        fontWeight: '600',
                        whiteSpace: 'nowrap'
                      }}>
                        {item.value} apps
                      </div>
                    </div>
                    <div style={{
                      marginTop: '10px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: '#5a5c69'
                    }}>
                      {item.day}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '1px',
                backgroundColor: '#eee'
              }}></div>
            </div>
          </div>
          
          {/* Recent Patients Table */}
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '25px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              color: '#232f66',
              marginTop: '0',
              marginBottom: '20px',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <FaUserInjured /> Recent Patients
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ 
                width: '100%',
                borderCollapse: 'collapse'
              }}>
                <thead>
                  <tr style={{ 
                    backgroundColor: '#f8f9fa',
                    borderBottom: '1px solid #eee'
                  }}>
                    <th style={{ 
                      padding: '12px 15px',
                      textAlign: 'left',
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#5a5c69'
                    }}>ID</th>
                    <th style={{ 
                      padding: '12px 15px',
                      textAlign: 'left',
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#5a5c69'
                    }}>Name</th>
                    <th style={{ 
                      padding: '12px 15px',
                      textAlign: 'left',
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#5a5c69'
                    }}>Last Visit</th>
                    <th style={{ 
                      padding: '12px 15px',
                      textAlign: 'left',
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#5a5c69'
                    }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPatients.map((patient, index) => (
                    <tr key={index} style={{ 
                      borderBottom: '1px solid #f0f0f0',
                      ':hover': {
                        backgroundColor: '#f9faff'
                      }
                    }}>
                      <td style={{ 
                        padding: '12px 15px',
                        fontSize: '13px',
                        color: '#2e3a59',
                        fontWeight: '500'
                      }}>{patient.id}</td>
                      <td style={{ 
                        padding: '12px 15px',
                        fontSize: '13px',
                        color: '#2e3a59',
                        fontWeight: '600'
                      }}>{patient.name}</td>
                      <td style={{ 
                        padding: '12px 15px',
                        fontSize: '13px',
                        color: '#5a5c69'
                      }}>{patient.lastVisit}</td>
                      <td style={{ 
                        padding: '12px 15px',
                        fontSize: '13px'
                      }}>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: '600',
                          backgroundColor: patient.status === 'Active' ? '#e6f7ee' : 
                                          patient.status === 'Follow-up' ? '#fff8e6' : '#ffebee',
                          color: patient.status === 'Active' ? '#1cc88a' : 
                                patient.status === 'Follow-up' ? '#f6c23e' : '#e74a3b'
                        }}>
                          {patient.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        {/* Upcoming Appointments and Quick Actions */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: windowWidth < 900 ? '1fr' : '2fr 1fr',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {/* Upcoming Appointments */}
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '25px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              color: '#232f66',
              marginTop: '0',
              marginBottom: '20px',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <FaCalendarCheck /> Upcoming Appointments
            </h3>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              gap: '15px'
            }}>
              {upcomingAppointments.map((appointment, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '15px',
                  backgroundColor: '#f9faff',
                  borderRadius: '10px',
                  borderLeft: '4px solid #4a6cc9',
                  transition: 'transform 0.2s ease',
                  ':hover': {
                    transform: 'translateX(5px)'
                  }
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#e6e9f9',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: '15px',
                    color: '#4a6cc9',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    {appointment.id.split('-')[1]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '15px',
                      fontWeight: '600',
                      color: '#2e3a59',
                      marginBottom: '5px'
                    }}>{appointment.patient}</div>
                    <div style={{
                      fontSize: '13px',
                      color: '#5a5c69'
                    }}>With {appointment.doctor}</div>
                  </div>
                  <div style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#4a6cc9',
                    backgroundColor: '#e6e9f9',
                    padding: '5px 10px',
                    borderRadius: '12px'
                  }}>
                    {appointment.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Quick Actions */}
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            padding: '25px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          }}>
            <h3 style={{
              color: '#232f66',
              marginTop: '0',
              marginBottom: '20px',
              fontSize: '18px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <FaBars /> Quick Actions
            </h3>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '15px'
            }}>
              {[
                { icon: <FaUserMd size={18} />, label: 'Add Doctor', color: '#1cc88a' },
                { icon: <FaUserInjured size={18} />, label: 'Add Patient', color: '#4e73df' },
                { icon: <FaCalendarCheck size={18} />, label: 'New Appointment', color: '#f6c23e' },
                { icon: <FaFileMedical size={18} />, label: 'Create Record', color: '#36b9cc' },
                { icon: <FaFileInvoiceDollar size={18} />, label: 'Generate Bill', color: '#e74a3b' },
                { icon: <FaChartLine size={18} />, label: 'View Reports', color: '#6f42c1' }
              ].map((action, index) => (
                <button key={index} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '15px 10px',
                  backgroundColor: `${action.color}10`,
                  border: `1px solid ${action.color}20`,
                  borderRadius: '10px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  ':hover': {
                    backgroundColor: `${action.color}20`,
                    transform: 'translateY(-2px)'
                  }
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: `${action.color}20`,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '10px',
                    color: action.color
                  }}>
                    {action.icon}
                  </div>
                  <div style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#2e3a59',
                    textAlign: 'center'
                  }}>
                    {action.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}