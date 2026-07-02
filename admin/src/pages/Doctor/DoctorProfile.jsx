import React, { useContext, useState, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import './DoctorProfile.css'

const DoctorProfile = () => {
  const {dToken, getProfileData, setProfileData, profileData, backendUrl} = useContext(DoctorContext)
  const {currency} = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);

  const updateProfile = async() => {
    try {
      const updatedata = {
        address : profileData.address,
        fees : profileData.fees,
        available : profileData.available
      }
      const result = await axios.post(backendUrl + '/api/doctor/update-profile', updatedata, {headers: {dToken}})

      if(result.data.success){
        toast.success(result.data.message)
        setIsEdit(false)
        getProfileData()
      }
      else{
        toast.error(result.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(dToken){
      getProfileData();
    }
  },[dToken])

  return profileData && (
    <div className="profile-container">
        <div className="profile-card">
          <div className="profile-img-container">
            <img className="profile-img" src={profileData.image} alt={profileData.name} />
          </div>
          
          <div className="profile-details">
            <div className="profile-header-info">
              <h2 className="profile-name">{profileData.name}</h2>
              <p className="profile-education">{profileData.degree} - {profileData.speciality}</p>
              <span className="profile-experience-badge">{profileData.experience}</span>
            </div>

            <div>
              <h3 className="profile-section-title">About</h3>
              <p className="profile-about-text">{profileData.about}</p>
            </div>

            <div>
              <h3 className="profile-section-title">Address</h3>
              <div className="profile-location-info">
                {isEdit ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <input
                      type="text"
                      className="profile-fee-input"
                      style={{ width: '100%' }}
                      value={profileData.address.line1}
                      onChange={(e) => setProfileData(prev => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value }
                      }))}
                    />
                    <input
                      type="text"
                      className="profile-fee-input"
                      style={{ width: '100%' }}
                      value={profileData.address.line2}
                      onChange={(e) => setProfileData(prev => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value }
                      }))}
                    />
                  </div>
                ) : (
                  <>
                    <p>{profileData.address?.line1}</p>
                    <p>{profileData.address?.line2}</p>
                  </>
                )}
              </div>
            </div>

            <div className="profile-fee-info">
              <span>Appointment Fee:</span>
              <span className="profile-fee-value">
                {currency}
                {isEdit ? (
                  <input
                    type="number"
                    className="profile-fee-input"
                    style={{ marginLeft: '8px' }}
                    onChange={(e) => {
                      setProfileData(prev => ({...prev, fees: e.target.value}))
                    }}
                    value={profileData.fees}
                  />
                ) : (
                  <span> {profileData.fees}</span>
                )}
              </span>
            </div>

            <label className="profile-availability">
              <input
                type="checkbox"
                className="profile-availability-checkbox"
                checked={profileData.available}
                onChange={() => isEdit && setProfileData(prev => ({...prev, available: !prev.available}))}
              />
              <span>Available for Booking</span>
            </label>

            <div>
              {isEdit ? (
                <button className="profile-action-btn" onClick={updateProfile}>Save Changes</button>
              ) : (
                <button className="profile-action-btn" onClick={() => setIsEdit(true)}>Edit Profile</button>
              )}
            </div>
          </div>
        </div>
    </div>
  )
}

export default DoctorProfile