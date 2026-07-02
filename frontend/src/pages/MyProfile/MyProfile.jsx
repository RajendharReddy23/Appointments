import {useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext';
import axios from 'axios'
import { toast } from 'react-toastify'
import './MyProfile.css'

const MyProfile = () => {
  const {userData,setUserData,token,loadProfileData,backendUrl} = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);
  const [image,setImage] = useState(false);

  const updateUserProfileData = async() => {
    try {
      const formData = new FormData();
      formData.append('name', userData.name);
      formData.append('phone', userData.phone);
      formData.append('address', JSON.stringify(userData.address));
      formData.append('dob', userData.dob);
      formData.append('gender', userData.gender);
      if (image) {
        formData.append('imageFile', image);
      }
      const { data } = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        formData,
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        await loadProfileData();
        setIsEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  }

  return userData && (
    <div className='max-w-lg flex flex-col gap-4 text-sm pt-5'>
      {/* Profile Image */}
      <div className='relative w-36'>
        <img
          className='w-36 rounded-lg object-cover'
          src={image ? URL.createObjectURL(image) : userData.image}
          alt="Profile"
        />
        {isEdit && (
          <label htmlFor='profile-img' className='absolute bottom-1 right-1 bg-white rounded-full p-1 cursor-pointer shadow'>
            <svg xmlns="http://www.w3.org/2000/svg" className='w-4 h-4 text-gray-600' fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828A2 2 0 019 16H7v-2a2 2 0 01.586-1.414z" />
            </svg>
            <input id='profile-img' type='file' accept='image/*' hidden onChange={(e) => setImage(e.target.files[0])} />
          </label>
        )}
      </div>

      {isEdit ? (
        <input 
          className='bg-gray-50 text-3xl font-medium max-w-60 border border-gray-300 rounded p-1 outline-none'
          type="text" 
          value={userData.name} 
          onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))}
        />
      ) : (
        <p className='text-3xl font-medium text-gray-800'>{userData.name}</p>
      )}

      <hr className='bg-zinc-400 h-[1px] border-none' />

      <div>
        <p className='text-neutral-500 underline font-semibold'>CONTACT INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-800'>
          <p className='font-medium'>Email:</p>
          {isEdit ? (
            <input 
              className='bg-gray-100 max-w-60 border border-gray-300 rounded p-1 outline-none'
              type="email" 
              value={userData.email} 
              onChange={e => setUserData(prev => ({ ...prev, email: e.target.value }))}
            />
          ) : (
            <p className='text-blue-500'>{userData.email}</p>
          )}

          <p className='font-medium'>Phone:</p>
          {isEdit ? (
            <input 
              className='bg-gray-100 max-w-60 border border-gray-300 rounded p-1 outline-none'
              type="text" 
              value={userData.phone} 
              onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))}
            />
          ) : (
            <p className='text-blue-400'>{userData.phone}</p>
          )}

          <p className='font-medium'>Address:</p>
          {isEdit ? (
            <div className='flex flex-col gap-1.5'>
              <input 
                className='bg-gray-100 max-w-60 border border-gray-300 rounded p-1 outline-none'
                type="text" 
                value={userData.address.line1} 
                onChange={e => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
              />
              <input 
                className='bg-gray-100 max-w-60 border border-gray-300 rounded p-1 outline-none'
                type="text" 
                value={userData.address.line2} 
                onChange={e => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
              />
            </div>
          ) : (
            <p className='text-gray-500'>
              {userData.address.line1} <br /> {userData.address.line2}
            </p>
          )}
        </div>
      </div>

      <div>
        <p className='text-neutral-500 underline font-semibold'>BASIC INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-800'>
          <p className='font-medium'>Gender:</p>
          {isEdit ? (
            <select 
              className='bg-gray-100 max-w-28 border border-gray-300 rounded p-1 outline-none'
              value={userData.gender} 
              onChange={e => setUserData(prev => ({ ...prev, gender: e.target.value }))}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p className='text-gray-500'>{userData.gender}</p>
          )}

          <p className='font-medium'>Birthday:</p>
          {isEdit ? (
            <input 
              className='bg-gray-100 max-w-28 border border-gray-300 rounded p-1 outline-none'
              type="date" 
              value={userData.dob} 
              onChange={e => setUserData(prev => ({ ...prev, dob: e.target.value }))}
            />
          ) : (
            <p className='text-gray-500'>{userData.dob}</p>
          )}
        </div>
      </div>

      <div className='mt-10'>
        {isEdit ? (
          <button 
            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer'
            onClick={updateUserProfileData}
          >
            Save Information
          </button>
        ) : (
          <button 
            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer'
            onClick={() => setIsEdit(true)}
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}

export default MyProfile
