import { useContext } from 'react'
import Login from './pages/Login/Login'
import { AdminContext } from './context/AdminContext'
import { DoctorContext } from './context/DoctorContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import DashBoard from './pages/Admin/DashBoard'
import DoctorsList from './pages/Admin/DoctorsList'
import AddDoctor from './pages/Admin/AddDoctor'
import AllAppointments from './pages/Admin/AllAppointments'
import DoctorDashBoard from './pages/Doctor/DoctorDashBoard'
import DoctorProfile from './pages/Doctor/DoctorProfile'
import DoctorAppointment from './pages/Doctor/DoctorAppointment'
import './App.css'

const App = () => {
  const { aToken } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  return aToken || dToken ? (
    <div className='app-container'>
      <ToastContainer />
      <NavBar />
      <div className='app-main'>
        <SideBar />
        <div className='app-content'>
          <Routes>
            {/* Admin routes */}
            <Route path='/' element={aToken ? <DashBoard /> : <DoctorDashBoard />} />
            <Route path='/admin-dashboard' element={<DashBoard />} />
            <Route path='/doctorslist' element={<DoctorsList />} />
            <Route path='/adddoctor' element={<AddDoctor />} />
            <Route path='/appointments' element={<AllAppointments />} />

            {/* Doctor routes */}
            <Route path='/doctors-dashboard' element={<DoctorDashBoard />} />
            <Route path='/doctor-profile' element={<DoctorProfile />} />
            <Route path='/doctor-appointment' element={<DoctorAppointment />} />
          </Routes>
        </div>
      </div>
    </div>
  ) : (
    <div>
      <ToastContainer />
      <Login />
    </div>
  )
}

export default App