import { useContext, useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets/assets_frontend/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } = useContext(AppContext);
  const navigate = useNavigate();

  const docInfo = useMemo(() => {
    return doctors.find((doc) => doc._id === docId) || null;
  }, [docId, doctors]);

  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');

  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const docSlots = useMemo(() => {
    if (!docInfo) return [];
    let today = new Date();
    let slots = [];
    for (let i = 0; i < 7; i++) {
      // getting date with index
      let currentdate = new Date(today);
      currentdate.setDate(today.getDate() + i);

      // setting end time of the date with index 
      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (currentdate.getDate() === today.getDate()) {
        currentdate.setHours(currentdate.getHours() > 10 ? currentdate.getHours() + 1 : 10);
        currentdate.setMinutes(currentdate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentdate.setHours(10);
        currentdate.setMinutes(0);
      }

      let timeSlots = [];
      while (currentdate < endTime) {
        let formattedTime = currentdate.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });

        let day = currentdate.getDate();
        let month = currentdate.getMonth() + 1;
        let year = currentdate.getFullYear();

        // Use underscore separator to match what bookAppointment sends
        const slotDate = day + '_' + month + '_' + year;

        // Show slot only if it is NOT already booked
        const isBooked = docInfo.slots_booked[slotDate]?.includes(formattedTime);
        if (!isBooked) {
          timeSlots.push({
            datetime: new Date(currentdate),
            time: formattedTime,
            slotDate: slotDate
          });
        }

        currentdate.setMinutes(currentdate.getMinutes() + 30);
      }
      slots.push(timeSlots);
    }
    return slots;
  }, [docInfo]);

  const relatedDocs = docInfo
    ? doctors.filter(doc => doc.speciality === docInfo.speciality && doc._id !== docInfo._id)
    : [];

  const bookAppointment = async() => {
    if(!token){
      toast.warn("Login to book appointment");
      return navigate('/login');
    }
    if(!slotTime){
      return toast.warn("Please select a time slot");
    }
    try{
      if(!docSlots[slotIndex] || docSlots[slotIndex].length === 0){
        return toast.warn("No available slots for the selected day. Please choose another day.");
      }
      const date = docSlots[slotIndex][0].datetime;
      let day = date.getDate()
      let month = date.getMonth()+1;
      let year = date.getFullYear();

      const slotDate = day+"_" +month+"_" + year;
      
      const {data} = await axios.post(backendUrl+"/api/user/book-appointment",{docId,slotDate,slotTime},{headers:{token:token}});
      if(data.success){
        toast.success(data.message);
        getDoctorsData();
        navigate('/my-appointment');
      }
      else{
        toast.error(data.message);
      }
    }
    catch(error){
      toast.error(error.response?.data?.message || error.message);
    }
  }

  return docInfo && (
    <div className='py-5'>
      {/* -- Doctor Details Section -- */}
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt={docInfo.name} />
        </div>

        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
          {/* -- Name & Verified Badge -- */}
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name}
            <img className='w-5' src={assets.verified_icon} alt="" />
          </p>

          {/* -- Degree, Speciality & Experience -- */}
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
          </div>

          {/* -- About Section -- */}
          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>
              About <img className='w-3' src={assets.info_icon} alt="" />
            </p>
            <p className='text-sm text-gray-500 max-w-[700px] mt-1 leading-relaxed'>{docInfo.about}</p>
          </div>

          {/* -- Appointment Fee -- */}
          <p className='text-gray-500 font-medium mt-4'>
            Appointment fee: <span className='text-gray-950 font-semibold'>{currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

      {/* -- Booking Slots Section -- */}
      <div className='sm:ml-72 sm:pl-4 mt-8 font-medium text-gray-700'>
        <p className='text-lg text-gray-800 font-semibold'>Booking slots</p>
        
        {/* -- Days Carousel -- */}
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4 scrollbar-none'>
          {docSlots.length > 0 && docSlots.map((item, index) => (
            <div 
              onClick={() => { setSlotIndex(index); setSlotTime(''); }} 
              key={index} 
              className={`text-center py-6 min-w-16 rounded-full cursor-pointer transition-all duration-300 ${slotIndex === index ? 'bg-primary text-white border-primary font-semibold' : 'border border-gray-200 text-gray-500'}`}
            >
              <p className='text-xs'>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
              <p className='text-sm mt-1'>{item[0] && item[0].datetime.getDate()}</p>
            </div>
          ))}
        </div>

        {/* -- Times Carousel -- */}
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4 scrollbar-none'>
          {docSlots.length > 0 && docSlots[slotIndex].map((item, index) => (
            <p 
              onClick={() => setSlotTime(item.time)} 
              key={index} 
              className={`text-sm font-light px-5 py-2 rounded-full cursor-pointer transition-all duration-300 flex-shrink-0 ${item.time === slotTime ? 'bg-primary text-white' : 'border border-gray-200 text-gray-650 hover:bg-gray-50'}`}
            >
              {item.time.toLowerCase().replace(" ", "")}
            </p>
          ))}
        </div>

        {/* -- Action Button -- */}
        <button onClick={bookAppointment} className='bg-primary text-white text-sm font-light px-14 py-3 rounded-full my-6 hover:scale-105 transition-all duration-300 shadow-md'>
          Book an appointment
        </button>
      </div>

      {/* -- Related Doctors Section -- */}
      {relatedDocs.length > 0 && (
        <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:px-10 border-t border-gray-200 pt-10'>
          <h1 className='text-3xl font-medium'>Related Doctors</h1>
          <p className='sm:w-1/3 text-center text-sm text-gray-500'>Simply browse through our comprehensive list of related doctors.</p>
          <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
            {relatedDocs.slice(0, 5).map((item, index) => (
              <div 
                onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0); }} 
                key={index} 
                className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500'
              >
                <img className='bg-blue-50 w-full' src={item.image} alt={item.name} />
                <div className='p-4'>
                  <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                    <p className='w-2 h-2 bg-green-500 rounded-full'></p>
                    <p>Available</p>
                  </div>
                  <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                  <p className='text-gray-600 text-sm'>{item.speciality}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Appointment
