/* eslint-disable react-hooks/set-state-in-effect */
import { useContext, useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import './MyAppointment.css'

const MyAppointment = () => {
  const { backendUrl,token } = useContext(AppContext)
  const navigate = useNavigate();
  const [appointments,setAppointments] = useState([]);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return `${dateArray[0]} ${months[parseInt(dateArray[1])-1]} ${dateArray[2]}`;
  }

  const getAppointments = useCallback(async() => {
    try{
      const {data} = await axios.post(backendUrl+"/api/user/appointments",{},{headers:{token:token}})
      if(data.success){
        setAppointments(data.appointments.reverse());
        console.log(data.appointments);
      } 
    } 
    catch(error){
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }
  }, [backendUrl, token]);

  const initPay = useCallback((order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount:order.amount,
      currency:order.currency,
      order_id:order.id,
      name:"Prescripto",
      description:"Payment for appointment",
      receipt:order.receipt,
      handler :async(response) => {
        const {data} = await axios.post(backendUrl+'/api/user/verify-razorpay',{razor_order_id:response.razorpay_order_id},{headers:{token:token}});
        if(data.success){
          toast.success(data.message);
          getAppointments();
          navigate('/my-appointment');
        }
        else{
          toast.error(data.message);
        }
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }, [backendUrl, token, navigate, getAppointments]);

  const appointmentRazorPay = async(appointmentId)=>{
    try {
      const {data} = await axios.post(backendUrl+'/api/user/payment-razorpay',{appointmentId},{headers:{token:token}})
      if(data.success){
        initPay(data.order)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }
  }

  const cancelAppointment = async(appointmentId) => {
    try{
      const {data} = await axios.post(backendUrl + "/api/user/cancel-appointment",{appointmentId},{headers:{token:token}})
      toast.success(data.message)
      getAppointments();
    } 
    catch(error){
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }  
  }

  useEffect(()=>{
    if(token){
      getAppointments();
    }
  },[token, getAppointments]);
  return (
    <div className='py-5'>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border-b border-gray-200 text-lg'>My Appointments</p>
      
      <div className='flex flex-col gap-4 pt-2'>
        {appointments.map((item, index) => (
          <div key={index} className='grid grid-cols-[1fr_2fr] sm:flex gap-4 py-4 border-b border-gray-200 last:border-none'>
            {/* -- Left: Doctor Image -- */}
            <div>
              <img className='w-32 bg-indigo-50 rounded-lg' src={item.docData.image} alt={item.docData.name} />
            </div>

            {/* -- Middle: Doctor Details -- */}
            <div className='flex-1 text-sm text-zinc-650 flex flex-col gap-1'>
              <p className='text-neutral-800 font-semibold text-lg'>{item.docData.name}</p>
              <p className='text-zinc-500 text-xs'>{item.docData.speciality}</p>
              <p className='text-zinc-700 font-medium mt-2'>Address:</p>
              <p className='text-xs text-zinc-500'>{item.docData.address.line1}</p>
              <p className='text-xs text-zinc-500'>{item.docData.address.line2}</p>
              <p className='text-xs text-zinc-500 mt-2'>
                <span className='text-zinc-700 font-medium'>Date & Time:</span> {slotDateFormat(item.slotDate)} | {item.slotTime}
              </p>
              
            </div>

            {/* -- Right: Actions -- */}
            <div className='flex flex-col justify-end gap-2 text-sm text-center'>
              {!item.cancelled && item.payment && !item.isCompleted && <button className='text-sm text-zinc-600 text-center sm:min-w-48 py-2 border border-gray-200 rounded hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer shadow-sm'> Paid </button>}
              {!item.cancelled && !item.payment && !item.isCompleted && <button onClick={()=>appointmentRazorPay(item._id)} className='text-sm text-zinc-600 text-center sm:min-w-48 py-2 border border-gray-200 rounded hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer shadow-sm'>
                Pay Online
              </button>}
              {!item.cancelled && !item.payment && !item.isCompleted && <button onClick={()=>cancelAppointment(item._id)} className='text-sm text-zinc-600 text-center sm:min-w-48 py-2 border border-gray-200 rounded hover:bg-red-650 hover:text-white transition-all duration-300 cursor-pointer shadow-sm'>
                Cancel appointment
              </button>}
              {item.cancelled && !item.isCompleted && <p className='text-sm text-zinc-600 text-center sm:min-w-48 py-2 border border-gray-200 rounded shadow-sm'>Cancelled</p>}
              {!item.cancelled && item.payment && !item.isCompleted && <p className='text-sm text-zinc-600 text-center sm:min-w-48 py-2 border border-gray-200 rounded shadow-sm'>Paid</p>}
              {!item.cancelled && !item.payment && item.isCompleted && <p className='text-sm text-zinc-600 text-center sm:min-w-48 py-2 border border-gray-200 rounded shadow-sm'>Completed</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointment
