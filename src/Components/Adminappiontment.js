import React, { useState, useEffect } from 'react';
import { 
  FaEdit, FaTrash, FaSearch, FaPlus, FaBars, FaUser, FaStethoscope, 
  FaClock, FaCalendarCheck, FaCalendarAlt, FaRegCalendarCheck, 
  FaRegCalendarTimes, FaRegClock, FaChartBar, FaFilter, FaSort,
  FaEye, FaDownload, FaPrint, FaBell, FaExclamationCircle
} from 'react-icons/fa';
import { mainContentStyle } from '../Components/SharedStyles';
import AdminNavigation from '../Components/AdminNavigation';

export default function Adminappiontment() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [appointments, setAppointments] = useState([
    { id: 1, patientName: 'John Smith', doctorName: 'Dr. Sarah Johnson', date: '2023-06-15', time: '09:00', status: 'Confirmed', reason: 'Annual Checkup', priority: 'high' },
    { id: 2, patientName: 'Maria Garcia', doctorName: 'Dr. Michael Chen', date: '2023-06-15', time: '10:30', status: 'Pending', reason: 'Headache', priority: 'medium' },
    { id: 3, patientName: 'David Kim', doctorName: 'Dr. Emily Wilson', date: '2023-06-16', time: '14:00', status: 'Completed', reason: 'Vaccination', priority: 'low' },
    { id: 4, patientName: 'Sarah Johnson', doctorName: 'Dr. Robert Davis', date: '2023-06-17', time: '11:15', status: 'Cancelled', reason: 'Follow-up', priority: 'medium' },
    { id: 5, patientName: 'Robert Wilson', doctorName: 'Dr. Lisa Brown', date: '2023-06-18', time: '13:45', status: 'Confirmed', reason: 'Dental Cleaning', priority: 'low' },
    { id: 6, patientName: 'Jennifer Lee', doctorName: 'Dr. James Taylor', date: '2023-06-18', time: '15:30', status: 'Pending', reason: 'Skin Check', priority: 'high' },
  ]);
  
  const [formData, setFormData] = useState({
    id: '',
    patientName: '',
    doctorName: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    status: 'Pending',
    reason: '',
    priority: 'medium'
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    upcoming: 0,
    pending: 0
  });
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'calendar'
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    updateStats();
    return () => window.removeEventListener('resize', handleResize);
  }, [appointments]);

  const updateStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const upcoming = appointments.filter(a => a.date >= today && a.status !== 'Cancelled').length;
    
    setStats({
      total: appointments.length,
      today: appointments.filter(a => a.date === today).length,
      upcoming: upcoming,
      pending: appointments.filter(a => a.status === 'Pending').length
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setAppointments(appointments.map(appt => appt.id === formData.id ? formData : appt));
      showNotification('Appointment updated successfully!', 'success');
    } else {
      const newAppointment = { ...formData, id: Date.now() };
      setAppointments([newAppointment, ...appointments]);
      showNotification('New appointment created successfully!', 'success');
    }
    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({
      id: '',
      patientName: '',
      doctorName: '',
      date: new Date().toISOString().split('T')[0],
      time: '09:00',
      status: 'Pending',
      reason: '',
      priority: 'medium'
    });
    setIsEditing(false);
  };

  const editAppointment = (appointment) => {
    setFormData(appointment);
    setIsEditing(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showNotification(`Editing appointment for ${appointment.patientName}`, 'info');
  };

  const deleteAppointment = (id) => {
    setDeletingId(id);
    setTimeout(() => {
      setAppointments(appointments.filter(appt => appt.id !== id));
      setDeletingId(null);
      showNotification('Appointment deleted successfully!', 'warning');
    }, 300);
  };

  const showNotification = (message, type) => {
    console.log(`${type}: ${message}`);
  };

  const filteredAppointments = appointments.filter(appt => {
    const matchesSearch = 
      appt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appt.reason.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || appt.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const statusColors = {
    Confirmed: { bg: '#d1fae5', text: '#065f46', icon: '✅', emoji: '✅' },
    Pending: { bg: '#fef3c7', text: '#92400e', icon: '⏳', emoji: '⏳' },
    Completed: { bg: '#dbeafe', text: '#1e40af', icon: '🏁', emoji: '✅' },
    Cancelled: { bg: '#fee2e2', text: '#991b1b', icon: '❌', emoji: '❌' }
  };

  const priorityColors = {
    high: { bg: '#fee2e2', text: '#dc2626', icon: '🔴' },
    medium: { bg: '#fef3c7', text: '#d97706', icon: '🟡' },
    low: { bg: '#d1fae5', text: '#059669', icon: '🟢' }
  };

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh',
      backgroundColor: '#f5f7ff',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      overflowX: 'hidden'
    }}>
      <AdminNavigation 
        sidebarCollapsed={sidebarCollapsed}
        windowWidth={windowWidth}
        setSidebarCollapsed={setSidebarCollapsed}
        activePage="appointments"
      />

      <div style={{
        ...mainContentStyle,
        flex: 1,
        padding: windowWidth < 768 ? '20px' : '30px',
        overflowY: 'auto',
        animation: 'fadeIn 0.5s ease-out',
        marginLeft: windowWidth < 768 && !sidebarCollapsed ? '280px' : '0',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        {/* Header with Stats */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '30px',
          padding: '25px',
          backgroundColor: '#fff',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
          animation: 'slideDown 0.4s ease-out',
          flexWrap: windowWidth < 768 ? 'wrap' : 'nowrap',
          gap: windowWidth < 768 ? '20px' : '0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              style={{
                background: 'linear-gradient(135deg, #3a4a8a 0%, #232f66 100%)',
                border: 'none',
                cursor: 'pointer',
                fontSize: '18px',
                color: '#fff',
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(58, 74, 138, 0.2)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                animation: 'pulse 2s infinite',
                ':hover': {
                  transform: 'rotate(90deg) scale(1.1)',
                  boxShadow: '0 6px 16px rgba(58, 74, 138, 0.3)'
                }
              }}
            >
              <FaBars />
            </button>
            <div>
              <h2 style={{ 
                color: '#232f66', 
                margin: '0 0 8px 0',
                fontSize: windowWidth < 768 ? '24px' : '32px',
                fontWeight: '800',
                letterSpacing: '-0.5px',
                background: 'linear-gradient(135deg, #232f66 0%, #4a6cc9 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Appointment Management
              </h2>
              <p style={{ 
                color: '#6c757d', 
                margin: 0,
                fontSize: '14px'
              }}>
                Manage and schedule patient appointments efficiently
              </p>
            </div>
          </div>
          
          <div style={{
            display: 'flex',
            gap: '10px',
            backgroundColor: '#f8fafc',
            padding: '8px',
            borderRadius: '12px'
          }}>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: '10px 20px',
                backgroundColor: viewMode === 'table' ? '#3a4a8a' : 'transparent',
                color: viewMode === 'table' ? '#fff' : '#6b7280',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                ':hover': {
                  backgroundColor: viewMode === 'table' ? '#3a4a8a' : '#e5e7eb'
                }
              }}
            >
              Table View
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              style={{
                padding: '10px 20px',
                backgroundColor: viewMode === 'calendar' ? '#3a4a8a' : 'transparent',
                color: viewMode === 'calendar' ? '#fff' : '#6b7280',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                ':hover': {
                  backgroundColor: viewMode === 'calendar' ? '#3a4a8a' : '#e5e7eb'
                }
              }}
            >
              Calendar View
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: windowWidth < 768 ? '1fr' : 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          marginBottom: '30px',
          animation: 'slideUp 0.5s ease-out 0.1s both'
        }}>
          {[
            { 
              icon: <FaCalendarAlt />, 
              label: 'Total Appointments', 
              value: stats.total, 
              color: '#3a4a8a', 
              bg: '#eef2ff',
              change: '+8%'
            },
            { 
              icon: <FaRegClock />, 
              label: 'Today', 
              value: stats.today, 
              color: '#10b981', 
              bg: '#ecfdf5',
              change: '+12%'
            },
            { 
              icon: <FaRegCalendarCheck />, 
              label: 'Upcoming', 
              value: stats.upcoming, 
              color: '#8b5cf6', 
              bg: '#f5f3ff',
              change: '+5%'
            },
            { 
              icon: <FaRegCalendarTimes />, 
              label: 'Pending', 
              value: stats.pending, 
              color: '#f59e0b', 
              bg: '#fffbeb',
              change: '+15%'
            }
          ].map((stat, index) => (
            <div key={index} style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '25px',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              borderLeft: `4px solid ${stat.color}`,
              animation: `slideUp 0.5s ease-out ${0.2 + index * 0.1}s both`,
              ':hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08)'
              }
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  backgroundColor: stat.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '15px',
                  color: stat.color,
                  fontSize: '20px',
                  animation: 'pulse 2s infinite'
                }}>
                  {stat.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ 
                    color: '#6c757d', 
                    margin: '0 0 5px 0',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    {stat.label}
                  </p>
                  <h3 style={{ 
                    color: '#232f66', 
                    margin: 0,
                    fontSize: '28px',
                    fontWeight: '700'
                  }}>
                    {stat.value}
                  </h3>
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '10px',
                borderTop: '1px solid #e5e7eb'
              }}>
                <span style={{
                  fontSize: '12px',
                  color: '#10b981',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <FaChartBar /> {stat.change}
                </span>
                <span style={{
                  fontSize: '12px',
                  color: '#9ca3af'
                }}>
                  This month
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Appointment Form with Animation */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: showForm ? '30px' : '0',
          boxShadow: showForm ? '0 8px 32px rgba(0, 0, 0, 0.08)' : 'none',
          marginBottom: '30px',
          maxHeight: showForm ? '2000px' : '0',
          overflow: 'hidden',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: showForm ? 1 : 0
        }}>
          {showForm && (
            <div style={{ animation: 'slideUp 0.5s ease-out' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '25px',
                paddingBottom: '20px',
                borderBottom: '2px solid #f0f2f5'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #3a4a8a 0%, #4a6cc9 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '20px',
                    animation: 'pulse 2s infinite'
                  }}>
                    {isEditing ? <FaEdit /> : <FaCalendarCheck />}
                  </div>
                  <div>
                    <h3 style={{
                      color: '#232f66',
                      margin: '0 0 5px 0',
                      fontSize: '22px',
                      fontWeight: '700'
                    }}>
                      {isEditing ? 'Edit Appointment' : 'Schedule New Appointment'}
                    </h3>
                    <p style={{
                      color: '#6c757d',
                      margin: 0,
                      fontSize: '14px'
                    }}>
                      {isEditing ? `Editing appointment for ${formData.patientName}` : 'Fill in appointment details'}
                    </p>
                  </div>
                </div>
                
                {isEditing && (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <span style={{
                      padding: '8px 16px',
                      backgroundColor: priorityColors[formData.priority].bg,
                      color: priorityColors[formData.priority].text,
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      {priorityColors[formData.priority].icon} {formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1)} Priority
                    </span>
                  </div>
                )}
              </div>
              
              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: windowWidth < 768 ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '25px',
                  marginBottom: '25px'
                }}>
                  {/* Patient & Doctor Section */}
                  <div style={{ animation: 'slideRight 0.4s ease-out' }}>
                    <div style={{ marginBottom: '25px' }}>
                      <h4 style={{
                        color: '#3a4a8a',
                        margin: '0 0 15px 0',
                        fontSize: '16px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: '#e0e7ff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#3a4a8a'
                        }}>
                          <FaUser />
                        </div>
                        Patient & Doctor Details
                      </h4>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#5a5c69',
                            fontSize: '14px',
                            fontWeight: '600'
                          }}>
                            Patient Name
                          </label>
                          <input
                            type="text"
                            name="patientName"
                            value={formData.patientName}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter patient full name"
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              outline: 'none',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                              }
                            }}
                          />
                        </div>
                        
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#5a5c69',
                            fontSize: '14px',
                            fontWeight: '600'
                          }}>
                            Doctor Name
                          </label>
                          <input
                            type="text"
                            name="doctorName"
                            value={formData.doctorName}
                            onChange={handleInputChange}
                            required
                            placeholder="Enter doctor name"
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              outline: 'none',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 style={{
                        color: '#3a4a8a',
                        margin: '0 0 15px 0',
                        fontSize: '16px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: '#f0f9ff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#3a4a8a'
                        }}>
                          <FaBell />
                        </div>
                        Priority & Status
                      </h4>
                      
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '15px'
                      }}>
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#5a5c69',
                            fontSize: '14px',
                            fontWeight: '600'
                          }}>
                            Priority
                          </label>
                          <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleInputChange}
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              backgroundColor: '#fff',
                              cursor: 'pointer',
                              outline: 'none',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                              }
                            }}
                          >
                            <option value="low">🟢 Low Priority</option>
                            <option value="medium">🟡 Medium Priority</option>
                            <option value="high">🔴 High Priority</option>
                          </select>
                        </div>
                        
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#5a5c69',
                            fontSize: '14px',
                            fontWeight: '600'
                          }}>
                            Status
                          </label>
                          <select
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              backgroundColor: '#fff',
                              cursor: 'pointer',
                              outline: 'none',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                              }
                            }}
                          >
                            <option value="Pending">⏳ Pending</option>
                            <option value="Confirmed">✅ Confirmed</option>
                            <option value="Completed">🏁 Completed</option>
                            <option value="Cancelled">❌ Cancelled</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details Section */}
                  <div style={{ animation: 'slideRight 0.4s ease-out 0.2s both' }}>
                    <div style={{ marginBottom: '25px' }}>
                      <h4 style={{
                        color: '#3a4a8a',
                        margin: '0 0 15px 0',
                        fontSize: '16px',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: '#fefce8',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#3a4a8a'
                        }}>
                          <FaCalendarCheck />
                        </div>
                        Appointment Details
                      </h4>
                      
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '15px',
                        marginBottom: '15px'
                      }}>
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#5a5c69',
                            fontSize: '14px',
                            fontWeight: '600'
                          }}>
                            Date
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            required
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              outline: 'none',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                              }
                            }}
                          />
                        </div>
                        
                        <div>
                          <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#5a5c69',
                            fontSize: '14px',
                            fontWeight: '600'
                          }}>
                            Time
                          </label>
                          <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            required
                            style={{
                              width: '100%',
                              padding: '14px 16px',
                              borderRadius: '10px',
                              border: '2px solid #e5e7eb',
                              fontSize: '15px',
                              transition: 'all 0.3s ease',
                              outline: 'none',
                              ':focus': {
                                borderColor: '#3a4a8a',
                                boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                              }
                            }}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label style={{
                          display: 'block',
                          marginBottom: '8px',
                          color: '#5a5c69',
                          fontSize: '14px',
                          fontWeight: '600'
                        }}>
                          Reason
                        </label>
                        <textarea
                          name="reason"
                          value={formData.reason}
                          onChange={handleInputChange}
                          placeholder="Enter appointment reason"
                          style={{
                            width: '100%',
                            padding: '14px 16px',
                            borderRadius: '10px',
                            border: '2px solid #e5e7eb',
                            fontSize: '15px',
                            transition: 'all 0.3s ease',
                            outline: 'none',
                            minHeight: '100px',
                            resize: 'vertical',
                            ':focus': {
                              borderColor: '#3a4a8a',
                              boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Form Action Buttons */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '25px',
                  borderTop: '2px solid #f0f2f5'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                  }}>
                    <button
                      type="button"
                      onClick={() => {
                        resetForm();
                        setShowForm(false);
                      }}
                      style={{
                        padding: '14px 28px',
                        backgroundColor: '#f8f9fa',
                        color: '#6c757d',
                        border: '2px solid #e5e7eb',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontSize: '15px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        ':hover': {
                          backgroundColor: '#e9ecef',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                        }
                      }}
                    >
                      Cancel
                    </button>
                    
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this appointment?')) {
                            deleteAppointment(formData.id);
                            resetForm();
                            setShowForm(false);
                          }
                        }}
                        style={{
                          padding: '14px 28px',
                          backgroundColor: '#fee2e2',
                          color: '#dc2626',
                          border: '2px solid #dc2626',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          fontSize: '15px',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          ':hover': {
                            backgroundColor: '#dc2626',
                            color: '#fff',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)'
                          }
                        }}
                      >
                        <FaTrash /> Delete Appointment
                      </button>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    style={{
                      padding: '14px 32px',
                      background: 'linear-gradient(135deg, #3a4a8a 0%, #4a6cc9 100%)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      boxShadow: '0 4px 12px rgba(58, 74, 138, 0.2)',
                      ':hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 8px 20px rgba(58, 74, 138, 0.3)'
                      }
                    }}
                  >
                    {isEditing ? (
                      <>
                        <FaEdit /> Update Appointment
                      </>
                    ) : (
                      <>
                        <FaPlus /> Schedule Appointment
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Appointments Table/Calendar */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '16px',
          padding: '30px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
          animation: 'slideUp 0.5s ease-out 0.3s both'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '25px',
            flexWrap: windowWidth < 768 ? 'wrap' : 'nowrap',
            gap: windowWidth < 768 ? '15px' : '0'
          }}>
            <div>
              <h3 style={{
                color: '#232f66',
                margin: '0 0 5px 0',
                fontSize: '22px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <FaCalendarCheck /> Appointments
                <span style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#6c757d',
                  backgroundColor: '#f8f9fa',
                  padding: '4px 12px',
                  borderRadius: '20px'
                }}>
                  {filteredAppointments.length} {filteredAppointments.length === 1 ? 'appointment' : 'appointments'}
                </span>
              </h3>
              <p style={{
                color: '#6c757d',
                margin: 0,
                fontSize: '14px'
              }}>
                {searchTerm ? `Search results for "${searchTerm}"` : 'Manage all appointments'}
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              <div style={{
                position: 'relative',
                width: windowWidth < 768 ? '100%' : '300px'
              }}>
                <input
                  type="text"
                  placeholder="Search by patient, doctor, or reason..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px 16px 14px 48px',
                    borderRadius: '12px',
                    border: '2px solid #e5e7eb',
                    fontSize: '15px',
                    transition: 'all 0.3s ease',
                    background: '#f8f9fa',
                    outline: 'none',
                    ':focus': {
                      borderColor: '#3a4a8a',
                      boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)',
                      background: '#fff'
                    }
                  }}
                />
                <FaSearch style={{
                  position: 'absolute',
                  left: '18px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af',
                  fontSize: '16px'
                }} />
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontSize: '15px',
                  backgroundColor: '#fff',
                  cursor: 'pointer',
                  minWidth: '150px',
                  outline: 'none',
                  ':focus': {
                    borderColor: '#3a4a8a',
                    boxShadow: '0 0 0 3px rgba(58, 74, 138, 0.1)'
                  }
                }}
              >
                <option value="all">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              
              <button
                onClick={() => {
                  resetForm();
                  setShowForm(!showForm);
                }}
                style={{
                  padding: '14px 28px',
                  backgroundColor: showForm ? '#e74a3b' : '#3a4a8a',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '15px',
                  fontWeight: '600',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 4px 12px rgba(58, 74, 138, 0.2)',
                  transform: showForm ? 'scale(0.95)' : 'scale(1)',
                  ':hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 8px 20px rgba(58, 74, 138, 0.3)'
                  }
                }}
              >
                {showForm ? <FaTrash /> : <FaPlus />}
                {showForm ? 'Cancel' : 'New Appointment'}
              </button>
            </div>
          </div>

          {/* Table View */}
          {viewMode === 'table' && (
            <div style={{
              overflowX: 'auto',
              borderRadius: '12px',
              border: '1px solid #e5e7eb'
            }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: windowWidth < 768 ? '800px' : '1000px'
              }}>
                <thead>
                  <tr style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
                    borderBottom: '2px solid #e5e7eb'
                  }}>
                    {['ID', 'Patient', 'Doctor', 'Date', 'Time', 'Status', 'Priority', 'Actions'].map((header, index) => (
                      <th key={index} style={{
                        padding: '18px 20px',
                        textAlign: 'left',
                        color: '#4b5563',
                        fontWeight: '700',
                        fontSize: '14px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((appt, index) => (
                    <tr 
                      key={appt.id} 
                      style={{
                        borderBottom: '1px solid #e5e7eb',
                        transition: 'all 0.3s ease',
                        opacity: deletingId === appt.id ? 0 : 1,
                        transform: deletingId === appt.id ? 'translateX(-20px)' : 'translateX(0)',
                        animation: `slideRight 0.4s ease-out ${index * 0.05}s both`,
                        ':hover': {
                          backgroundColor: '#f8fafc',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      <td style={{
                        padding: '18px 20px',
                        color: '#6b7280',
                        fontSize: '14px',
                        fontWeight: '500',
                        fontFamily: "'SF Mono', monospace"
                      }}>#{appt.id}</td>
                      <td style={{
                        padding: '18px 20px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            backgroundColor: '#eef2ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#3a4a8a',
                            fontSize: '18px',
                            transition: 'all 0.3s ease'
                          }}>
                            <FaUser />
                          </div>
                          <div>
                            <div style={{
                              color: '#374151',
                              fontSize: '15px',
                              fontWeight: '600',
                              marginBottom: '4px'
                            }}>
                              {appt.patientName}
                            </div>
                            <div style={{
                              fontSize: '13px',
                              color: '#6b7280'
                            }}>
                              {appt.reason}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{
                        padding: '18px 20px',
                        color: '#6b7280',
                        fontSize: '14px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '12px',
                            backgroundColor: '#f0f7ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#3a4a8a',
                            fontSize: '18px',
                            transition: 'all 0.3s ease'
                          }}>
                            <FaStethoscope />
                          </div>
                          <span>{appt.doctorName}</span>
                        </div>
                      </td>
                      <td style={{
                        padding: '18px 20px',
                        color: '#6b7280',
                        fontSize: '14px',
                        fontWeight: '500'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                          <FaCalendarAlt style={{ color: '#3a4a8a' }} />
                          {appt.date}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <FaClock style={{ color: '#3a4a8a' }} />
                          {appt.time}
                        </div>
                      </td>
                      <td style={{ padding: '18px 20px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '8px 16px',
                          borderRadius: '20px',
                          fontWeight: '600',
                          fontSize: '13px',
                          backgroundColor: statusColors[appt.status].bg,
                          color: statusColors[appt.status].text,
                          transition: 'all 0.3s ease',
                          ':hover': {
                            transform: 'scale(1.05)'
                          }
                        }}>
                          {statusColors[appt.status].emoji} {appt.status}
                        </span>
                      </td>
                      <td style={{ padding: '18px 20px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '8px 16px',
                          borderRadius: '20px',
                          fontWeight: '600',
                          fontSize: '12px',
                          backgroundColor: priorityColors[appt.priority].bg,
                          color: priorityColors[appt.priority].text,
                          transition: 'all 0.3s ease',
                          ':hover': {
                            transform: 'scale(1.05)'
                          }
                        }}>
                          {priorityColors[appt.priority].icon} {appt.priority}
                        </span>
                      </td>
                      <td style={{
                        padding: '18px 20px',
                        textAlign: 'right'
                      }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => editAppointment(appt)}
                            style={{
                              backgroundColor: '#eef2ff',
                              border: 'none',
                              color: '#3a4a8a',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              cursor: 'pointer',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '40px',
                              height: '40px',
                              ':hover': {
                                backgroundColor: '#3a4a8a',
                                color: '#fff',
                                transform: 'rotate(5deg) scale(1.1)'
                              }
                            }}
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete appointment for ${appt.patientName}?`)) {
                                deleteAppointment(appt.id);
                              }
                            }}
                            style={{
                              backgroundColor: '#fef2f2',
                              border: 'none',
                              color: '#ef4444',
                              borderRadius: '8px',
                              padding: '10px 14px',
                              cursor: 'pointer',
                              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '40px',
                              height: '40px',
                              ':hover': {
                                backgroundColor: '#ef4444',
                                color: '#fff',
                                transform: 'rotate(-5deg) scale(1.1)'
                              }
                            }}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Calendar View */}
          {viewMode === 'calendar' && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '20px'
            }}>
              {filteredAppointments.map((appt, index) => (
                <div 
                  key={appt.id}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: `2px solid ${statusColors[appt.status].bg}`,
                    padding: '25px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    animation: `slideUp 0.4s ease-out ${index * 0.05}s both`,
                    opacity: deletingId === appt.id ? 0 : 1,
                    transform: deletingId === appt.id ? 'scale(0.9)' : 'scale(1)',
                    ':hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
                    }
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <h4 style={{
                          color: '#232f66',
                          margin: 0,
                          fontSize: '18px',
                          fontWeight: '700'
                        }}>
                          {appt.patientName}
                        </h4>
                        <span style={{
                          padding: '4px 10px',
                          backgroundColor: statusColors[appt.status].bg,
                          color: statusColors[appt.status].text,
                          borderRadius: '12px',
                          fontSize: '11px',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          {statusColors[appt.status].icon} {appt.status}
                        </span>
                      </div>
                      <p style={{
                        color: '#6c757d',
                        margin: '0 0 10px 0',
                        fontSize: '14px'
                      }}>
                        <FaStethoscope style={{ marginRight: '8px' }} /> {appt.doctorName}
                      </p>
                    </div>
                    <div style={{
                      fontSize: '24px',
                      color: '#3a4a8a',
                      opacity: 0.7
                    }}>
                      📅
                    </div>
                  </div>

                  <div style={{
                    marginBottom: '20px',
                    padding: '15px',
                    backgroundColor: '#f8fafc',
                    borderRadius: '12px'
                  }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaCalendarAlt style={{ color: '#6c757d' }} />
                        <span style={{ color: '#6c757d' }}>Date:</span>
                      </div>
                      <div style={{ color: '#374151', fontWeight: '600' }}>
                        {appt.date}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaClock style={{ color: '#6c757d' }} />
                        <span style={{ color: '#6c757d' }}>Time:</span>
                      </div>
                      <div style={{ color: '#374151', fontWeight: '600' }}>
                        {appt.time}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FaExclamationCircle style={{ color: '#6c757d' }} />
                        <span style={{ color: '#6c757d' }}>Priority:</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{
                          padding: '4px 8px',
                          backgroundColor: priorityColors[appt.priority].bg,
                          color: priorityColors[appt.priority].text,
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: '600'
                        }}>
                          {priorityColors[appt.priority].icon} {appt.priority}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{
                    marginBottom: '20px',
                    fontSize: '14px',
                    color: '#6b7280'
                  }}>
                    <strong>Reason:</strong> {appt.reason}
                  </div>

                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '15px',
                    borderTop: '1px solid #e5e7eb'
                  }}>
                    <button
                      onClick={() => editAppointment(appt)}
                      style={{
                        padding: '10px 20px',
                        backgroundColor: '#eef2ff',
                        color: '#3a4a8a',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        ':hover': {
                          backgroundColor: '#3a4a8a',
                          color: '#fff',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete appointment for ${appt.patientName}?`)) {
                          deleteAppointment(appt.id);
                        }
                      }}
                      style={{
                        padding: '10px 20px',
                        backgroundColor: '#fee2e2',
                        color: '#dc2626',
                        border: '1px solid #dc2626',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        ':hover': {
                          backgroundColor: '#dc2626',
                          color: '#fff',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredAppointments.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#9ca3af'
            }}>
              <div style={{
                fontSize: '48px',
                marginBottom: '20px',
                opacity: 0.5,
                animation: 'pulse 2s infinite'
              }}>
                📅
              </div>
              <h4 style={{
                fontSize: '18px',
                fontWeight: '600',
                marginBottom: '10px',
                color: '#6b7280'
              }}>
                No appointments found
              </h4>
              <p style={{
                fontSize: '14px',
                color: '#9ca3af'
              }}>
                {searchTerm ? 'Try a different search term' : 'Schedule your first appointment to get started'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Global CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #a1a1a1;
        }
      `}</style>
    </div>
  );
}