import { useContext, useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'

const Doctors = () => {
  const { speciality } = useParams();
  const [showFilter, setShowFilter] = useState(false);
  const { doctors } = useContext(AppContext)
  const navigate = useNavigate();

  const filterDoc = useMemo(() => {
    if (speciality) {
      return doctors.filter(item => item.speciality.toLowerCase() === speciality.toLowerCase());
    } else {
      return doctors;
    }
  }, [doctors, speciality]);

  return (
    <div>
      <p className='text-gray-600'>Browse through the doctors by speciality.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        {/* -- Sidebar Filter Toggle for Mobile -- */}
        <button 
          onClick={() => setShowFilter(prev => !prev)} 
          className={`py-1 px-3 border border-gray-300 rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-primary text-white border-primary' : ''}`}
        >
          Filters
        </button>

        {/* -- Sidebar Filter Options -- */}
        <div className={`flex-col gap-4 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <p 
            onClick={() => speciality === 'General physician' ? navigate('/doctors') : navigate('/doctors/General physician')} 
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer transition-all ${speciality === 'General physician' ? 'bg-indigo-50 text-black border-primary font-semibold' : 'hover:bg-gray-50'}`}
          >
            General physician
          </p>
          <p 
            onClick={() => speciality === 'Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist')} 
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer transition-all ${speciality === 'Gynecologist' ? 'bg-indigo-50 text-black border-primary font-semibold' : 'hover:bg-gray-50'}`}
          >
            Gynecologist
          </p>
          <p 
            onClick={() => speciality === 'Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist')} 
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer transition-all ${speciality === 'Dermatologist' ? 'bg-indigo-50 text-black border-primary font-semibold' : 'hover:bg-gray-50'}`}
          >
            Dermatologist
          </p>
          <p 
            onClick={() => speciality === 'Pediatricians' ? navigate('/doctors') : navigate('/doctors/Pediatricians')} 
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer transition-all ${speciality === 'Pediatricians' ? 'bg-indigo-50 text-black border-primary font-semibold' : 'hover:bg-gray-50'}`}
          >
            Pediatricians
          </p>
          <p 
            onClick={() => speciality === 'Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist')} 
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer transition-all ${speciality === 'Neurologist' ? 'bg-indigo-50 text-black border-primary font-semibold' : 'hover:bg-gray-50'}`}
          >
            Neurologist
          </p>
          <p 
            onClick={() => speciality === 'Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist')} 
            className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer transition-all ${speciality === 'Gastroenterologist' ? 'bg-indigo-50 text-black border-primary font-semibold' : 'hover:bg-gray-50'}`}
          >
            Gastroenterologist
          </p>
        </div>

        {/* -- Doctors Grid -- */}
        <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-6'>
          {filterDoc.map((item, index) => (
            <div 
              onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0); }} 
              key={index} 
              className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500'
            >
              <img className='bg-blue-50 w-full' src={item.image} alt={item.name} />
              <div className='p-4'>
                <div className={`flex items-center gap-2 text-sm text-center ${item.available?'text-green-500':'text-red-500'}`}>
                                <p className={`w-2 h-2 ${item.available ? "bg-green-500" : "bg-red-500"} rounded-full`}></p><p>{item.available ? "Available" : "Not Available"}</p>
                            </div>
                <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                <p className='text-gray-600 text-sm'>{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Doctors
