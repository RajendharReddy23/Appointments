import { assets } from '../../assets/assets/assets_frontend/assets'

const About = () => {
  return (
    <div>
        {/* -- Title -- */}
        <div className='text-center text-2xl pt-10 text-gray-500'>
            <p>ABOUT <span className='text-gray-700 font-semibold'>US</span></p>
        </div>

        {/* -- Content -- */}
        <div className='my-10 flex flex-col md:flex-row gap-12'>
            <img className='w-full md:max-w-[360px] rounded-lg shadow-sm' src={assets.about_image} alt="" />
            <div className='flex-1 flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600 leading-relaxed'>
                <p>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
                <p>Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.</p>
                <b className='text-gray-800 font-semibold'>Our Vision</b>
                <p>Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
            </div>
        </div>

        {/* -- Why Choose Us -- */}
        <div className='text-xl my-4 text-gray-800 font-semibold'>
            <p>Why <span className='text-gray-700 font-semibold'>Choose Us</span></p>
        </div>

        <div className='flex flex-col md:flex-row border border-gray-200 rounded-lg text-sm mb-20'>
            <div className='flex flex-col gap-5 px-10 md:px-16 py-8 sm:py-16 border-b md:border-r md:border-b-0 border-gray-200 last:border-none text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-650 cursor-pointer group'>
                <b className='text-gray-800 font-semibold group-hover:text-white'>Easy Appointment Scheduling</b>
                <p className='text-sm leading-relaxed group-hover:text-white'>Booking an appointment with your preferred doctor has never been easier. Browse through our list of qualified doctors, view their availability, and schedule an appointment that works best for you—all within a few clicks.</p>
            </div>
            
            <div className='flex flex-col gap-5 px-10 md:px-16 py-8 sm:py-16 border-b md:border-r md:border-b-0 border-gray-200 last:border-none text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-650 cursor-pointer group'>
                <b className='text-gray-800 font-semibold group-hover:text-white'>Comprehensive Doctor Profiles</b>
                <p className='text-sm leading-relaxed group-hover:text-white'>Detailed profiles of our trusted professionals, complete with qualifications, specialties, and experience, allowing you to choose the perfect care provider.</p>
            </div>

            <div className='flex flex-col gap-5 px-10 md:px-16 py-8 sm:py-16 border-gray-200 last:border-none text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-650 cursor-pointer group'>
                <b className='text-gray-800 font-semibold group-hover:text-white'>Secure Health Records</b>
                <p className='text-sm leading-relaxed group-hover:text-white'>Access your medical history anytime, anywhere. With secure digital storage, you can easily track your prescriptions, lab results, and doctor's notes, ensuring you always have your health information at your fingertips.</p>
            </div>
        </div>
    </div>
  )
}

export default About
