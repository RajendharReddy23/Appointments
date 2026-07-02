import { assets } from '../assets/assets/assets_frontend/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            {/* -- Left Section -- */}
            <div>
                <img className='mb-5 w-40' src={assets.logo} alt="" />
                <p className='w-full md:w-2/3 text-gray-600 leading-6'>
                    Prescripto is committed to making high-quality healthcare accessible, simple, and hassle-free. Browse verified doctors, read Patient reviews, and book appointments in a matter of clicks.
                </p>
            </div>

            {/* -- Center Section -- */}
            <div>
                <p className='text-xl font-medium mb-5 text-gray-800 font-semibold'>COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li className='hover:text-primary cursor-pointer transition-colors duration-200'>Home</li>
                    <li className='hover:text-primary cursor-pointer transition-colors duration-200'>About us</li>
                    <li className='hover:text-primary cursor-pointer transition-colors duration-200'>Contact us</li>
                    <li className='hover:text-primary cursor-pointer transition-colors duration-200'>Privacy Policy</li>
                </ul>
            </div>

            {/* -- Right Section -- */}
            <div>
                <p className='text-xl font-medium mb-5 text-gray-800 font-semibold'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+1-212-456-7890</li>
                    <li>prescriptodev@gmail.com</li>
                </ul>
            </div>
        </div>

        {/* -- Copyright Text -- */}
        <div>
            <hr className='border-gray-300' />
            <p className='py-5 text-sm text-center text-gray-500'>
                Copyright 2024 @ Prescripto - All Rights Reserved.
            </p>
        </div>
    </div>
  )
}

export default Footer