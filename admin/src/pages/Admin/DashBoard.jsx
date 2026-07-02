import React, { useContext, useEffect } from 'react'
import { AppContext } from '../../context/AppContext';
import { AdminContext } from '../../context/AdminContext';
import { assets } from '../../assets/assets';
import './DashBoard.css';

const DashBoard = () => {
  const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext);
  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken, getDashData]);

  return dashData && (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>
      
      <div className="dashboard-stats-grid">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon-wrapper">
            <img src={assets.doctor_icon} alt="Doctors" className="dashboard-stat-icon" />
          </div>
          <div className="dashboard-stat-info">
            <span className="dashboard-stat-value">{dashData.doctors}</span>
            <span className="dashboard-stat-label">Total Doctors</span>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon-wrapper">
            <img src={assets.appointment_icon} alt="Appointments" className="dashboard-stat-icon" />
          </div>
          <div className="dashboard-stat-info">
            <span className="dashboard-stat-value">{dashData.appointments}</span>
            <span className="dashboard-stat-label">Total Appointments</span>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon-wrapper">
            <img src={assets.patients_icon} alt="Patients" className="dashboard-stat-icon" />
          </div>
          <div className="dashboard-stat-info">
            <span className="dashboard-stat-value">{dashData.patients}</span>
            <span className="dashboard-stat-label">Total Patients</span>
          </div>
        </div>
      </div>

      <div className="dashboard-recent-section">
        <div className="dashboard-recent-header">
          <img src={assets.list_icon} alt="List" />
          <p>Latest Bookings</p>
        </div>
        <div className="dashboard-recent-table-wrapper">
          <table className="dashboard-recent-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {
                dashData.latestAppointments.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={item.docData.image} alt="" style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover' }} />
                        <span>{item.docData.name}</span>
                      </div>
                    </td>
                    <td>{slotDateFormat(item.slotDate)}</td>
                    <td>
                      {item.cancelled 
                        ? <span style={{ color: 'var(--color-danger)', fontWeight: '600' }}>Cancelled</span>
                        : <img 
                            onClick={() => cancelAppointment(item._id)} 
                            src={assets.cancel_icon} 
                            alt="Cancel" 
                            style={{ cursor: 'pointer', width: '20px' }} 
                          />
                      }
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default DashBoard