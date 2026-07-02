import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import '../../pages/Admin/AllAppointments.css'

const DoctorAppointment = () => {
  const {dToken, appointment, getAppointments, completeAppointment, cancelAppointment} = useContext(DoctorContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);

  useEffect(()=>{
    if(dToken){
      getAppointments();
    }
  },[dToken]);

  return (
    <div className='all-appointments-container'>
      <p className='all-appointments-title'>All Appointments</p>  
      <div className='appointments-table-wrapper'>
        <table className='appointments-table'>
          <thead>
            <tr>
              <th>#</th>
              <th>Patient</th>
              <th>Payment</th>
              <th>Age</th>
              <th>Date & Time</th>
              <th>Fees</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              appointment.map((item,index)=>(
                <tr key={index}>
                  <td>{index+1}</td>
                  <td>
                    <div className='appointment-patient-info'>
                      <img className='appointment-patient-img' src={item.userData.image} alt={item.userData.name} />
                      <span className='appointment-patient-name'>{item.userData.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`appointment-status ${item.payment ? 'booked' : 'completed'}`}>
                      {item.payment ? 'Online' : 'Cash'}
                    </span>
                  </td>
                  <td>{calculateAge(item.userData.dob)}</td>
                  <td>{slotDateFormat(item.slotDate)}, {item.slotTime}</td>
                  <td>{currency}{item.amount}</td>
                  <td>
                    {item.cancelled ? (
                      <span className='appointment-status cancelled'>Cancelled</span>
                    ) : item.isCompleted ? (
                      <span className='appointment-status completed'>Completed</span>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button 
                          onClick={()=>cancelAppointment(item._id)} 
                          className='appointment-action-btn'
                          title="Cancel Appointment"
                        >
                          <img src={assets.cancel_icon} alt="Cancel" style={{ width: '20px' }} />
                        </button>
                        <button 
                          onClick={()=>completeAppointment(item._id)} 
                          className='appointment-action-btn'
                          title="Complete Appointment"
                          style={{ color: 'var(--color-success)' }}
                        >
                          <img src={assets.tick_icon} alt="Complete" style={{ width: '20px' }} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DoctorAppointment