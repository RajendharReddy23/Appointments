import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import './NavBar.css'

const NavBar = () => {
    const {aToken, setAToken} = useContext(AdminContext);
    const {dToken, setDToken} = useContext(DoctorContext);
    const navigate = useNavigate()

    const logout = () => {
        navigate('/');
        if (aToken) {
            localStorage.removeItem('aToken');
            setAToken('');
        }
        if (dToken) {
            localStorage.removeItem('dToken');
            setDToken(null);
        }
    }
  return (
    <div className='navbar'>
      <div className='navbar-brand'>
        <img className='navbar-logo' src={assets.admin_logo} alt="" />
        <p className='navbar-badge'>{aToken ? 'Admin' : 'Doctor Panel'}</p>
      </div>  
      <button className='navbar-logout-btn' onClick={logout}>Logout</button>
    </div>
  )
}

export default NavBar