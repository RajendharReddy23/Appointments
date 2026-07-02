import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import '../../pages/Admin/DashBoard.css'

const DoctorDashBoard = () => {
    const { dToken, dashData, getDashData, cancelAppointment } = useContext(DoctorContext);
    const { slotDateFormat } = useContext(AppContext);

    useEffect(() => {
        if (dToken) {
            getDashData();
        }
    }, [dToken]);

    return dashData && (
        <div>
            <div className="dashboard">
                <h1 className="dashboard-title">Dashboard</h1>

                <div className="dashboard-stats-grid">
                    <div className="dashboard-stat-card">
                        <div className="dashboard-stat-icon-wrapper">
                            <img src={assets.earning_icon} alt="Earnings" className="dashboard-stat-icon" />
                        </div>
                        <div className="dashboard-stat-info">
                            <span className="dashboard-stat-value">{dashData.earnings}</span>
                            <span className="dashboard-stat-label">Earnings</span>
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
                                    <th>Patient</th>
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
                                                    <img src={item.userData.image} alt="" style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover' }} />
                                                    <span>{item.userData.name}</span>
                                                </div>
                                            </td>
                                            <td>{slotDateFormat(item.slotDate)}</td>
                                            <td>
                                                {item.cancelled
                                                    ? <span style={{ color: 'var(--color-danger)', fontWeight: '600' }}>Cancelled</span>
                                                    : item.isCompleted
                                                    ? <span style={{ color: 'green', fontWeight: '600' }}>Completed</span>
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
        </div>
    )
}

export default DoctorDashBoard