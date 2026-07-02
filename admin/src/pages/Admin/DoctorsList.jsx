import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import './DoctorsList.css'

const DoctorsList = () => {
  const {doctors,aToken,getAllDoctors,changeAvailability} = useContext(AdminContext);
  useEffect(()=>{
    if(aToken){
      getAllDoctors();
    }
  },[aToken, getAllDoctors])
  return (
    <div className='doctors-list'>
      <h1 className='doctors-list-title'>
        All Doctors
      </h1>
      <div className='doctors-list-grid'>
        {
          doctors.map((item,index)=>(
            <div key={index} className='doctor-card'>
              <img src={item.image} alt={item.name} className='doctor-card-img' />
              <div className='doctor-card-info'>
                <div className={`doctor-card-status ${item.available ? '' : 'unavailable'}`}>
                  <span className='doctor-card-status-dot'></span>
                  <span>{item.available ? 'Available' : 'Not Available'}</span>
                </div>
                <p className='doctor-card-name'>{item.name}</p>
                <p className='doctor-card-speciality'>{item.speciality}</p>
                <div className='doctor-card-availability-toggle'>
                  <input onChange={() => changeAvailability(item._id)} type="checkbox" name={`status-${index}`} id={`status-${index}`} checked={item.available} readOnly />
                  <label htmlFor={`status-${index}`}>{item.available ? "Available" : "Not Available"}</label>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorsList