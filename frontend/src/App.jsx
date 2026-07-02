import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Doctors from './pages/Doctors/Doctors'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import MyAppointment from './pages/MyAppointment/MyAppointment'
import MyProfile from './pages/MyProfile/MyProfile'
import Login from './pages/Login/Login'
import Appointment from './pages/Appointment/Appointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer />
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/doctors' element={<Doctors/>}/>
        <Route path='/doctors/:speciality' element={<Doctors/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/appointment/:docId' element={<Appointment/>}/>
        <Route path='/my-appointment' element={<MyAppointment/>}/>
        <Route path='/my-profile' element={<MyProfile/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App