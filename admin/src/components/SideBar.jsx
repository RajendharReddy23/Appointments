import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import './SideBar.css'

const SideBar = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return (
    <div className='sidebar'>
      {aToken && (
        <ul className='sidebar-menu'>
          <NavLink to='/' className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <img className='sidebar-icon' src={assets.home_icon} alt="" />
            <p className='sidebar-text'>Dashboard</p>
          </NavLink>
          <NavLink to='/doctorslist' className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <img className='sidebar-icon' src={assets.people_icon} alt="" />
            <p className='sidebar-text'>Doctor List</p>
          </NavLink>
          <NavLink to='/adddoctor' className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <img className='sidebar-icon' src={assets.add_icon} alt="" />
            <p className='sidebar-text'>Add Doctor</p>
          </NavLink>
          <NavLink to='/appointments' className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <img className='sidebar-icon' src={assets.appointment_icon} alt="" />
            <p className='sidebar-text'>Appointments</p>
          </NavLink>
        </ul>
      )}

      {dToken && (
        <ul className='sidebar-menu'>
          <NavLink to='/' className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <img className='sidebar-icon' src={assets.home_icon} alt="" />
            <p className='sidebar-text'>Dashboard</p>
          </NavLink>
          <NavLink to='/doctor-appointment' className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <img className='sidebar-icon' src={assets.appointment_icon} alt="" />
            <p className='sidebar-text'>Appointments</p>
          </NavLink>
          <NavLink to='/doctor-profile' className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <img className='sidebar-icon' src={assets.add_icon} alt="" />
            <p className='sidebar-text'>Profile</p>
          </NavLink>
        </ul>
      )}
    </div>
  )
}

export default SideBar;