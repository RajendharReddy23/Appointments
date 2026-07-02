import { useContext, useEffect } from 'react'
import './AllAppointments.css'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext';
import { assets } from '../../assets/assets';

const AllAppointments = () => {
  const { aToken, appointments, getAllAppointments, cancelAppointment } = useContext(AdminContext);
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext);
  
  useEffect(() => {
    if (aToken) {
      getAllAppointments();
    }
  }, [aToken, getAllAppointments]);

  return (
    <div className='all-appointments-container'>
      <p className='all-appointments-title'>All Appointments</p>
      <div className='appointments-table-wrapper'>
        <table className='appointments-table'>
          <thead>
            <tr>
              <th>#</th>
              <th>Patient</th>
              <th>Age</th>
              <th>Date & Time</th>
              <th>Doctor Name</th>
              <th>Fees</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>
                  <div className='appointment-patient-info'>
                    <img className='appointment-patient-img' src={item.userData.image} alt={item.userData.name} />
                    <span className='appointment-patient-name'>{item.userData.name}</span>
                  </div>
                </td>
                <td>{calculateAge(item.userData.dob)}</td>
                <td>{slotDateFormat(item.slotDate)} {item.slotTime}</td>
                <td>
                  <div className='appointment-patient-info'>
                    <img className='appointment-patient-img' src={item.docData.image} alt={item.docData.name} />
                    <span className='appointment-patient-name'>{item.docData.name}</span>
                  </div>
                </td>
                <td>{currency}{item.docData.fees}</td>
                <td>
                  {item.cancelled 
                    ? <span className='appointment-status cancelled'>Cancelled</span>
                    : item.isCompleted
                    ?
                    <p>Completed</p>
                    :<button onClick={() => cancelAppointment(item._id)} className='appointment-action-btn'>
                        <img src={assets.cancel_icon} alt="Cancel" style={{ width: '20px' }} />
                      </button>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllAppointments
