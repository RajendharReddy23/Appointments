import { useState, useContext } from 'react'
import {assets} from '../../assets/assets';
import { AdminContext } from '../../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import './AddDoctor.css'

const AddDoctor = () => {
  const [docImg,setDocImg] = useState(false);
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [experience,setExperience] = useState('1 Year');
  const [fees,setFees] = useState('');
  const [speciality,setSpeciality] = useState('General Physician');
  const [degree,setDegree] = useState('');
  const [about,setAbout] = useState('');
  const [address1,setAddress1] = useState('');
  const [address2,setAddress2] = useState('');

  const {url,aToken} = useContext(AdminContext);

  const onSubmitHandler = async(e) => {
    e.preventDefault();
    try{
      if(!docImg){
        return toast.error('Image Not Selected')
      }
      const formData = new FormData();
      formData.append('image',docImg);
      formData.append('name',name);
      formData.append('email',email);
      formData.append('password',password);
      formData.append('experience',experience);
      formData.append('fees',fees);
      formData.append('speciality',speciality);
      formData.append('degree',degree);
      formData.append('about',about);
      formData.append('address', JSON.stringify({ line1: address1, line2: address2 }));
      
      const {data} = await axios.post(url+'/api/admin/add-doctor',formData,{
        headers:{Authorization:`Bearer ${aToken}`}
      })

      if(data.success){
        toast.success(data.message);
        setName('');
        setEmail('');
        setPassword('');
        setExperience('1 Year');
        setFees('');
        setSpeciality('General Physician');
        setDegree('');
        setAbout('');
        setAddress1('');
        setAddress2('');
        setDocImg(false);
      }
      else{
        toast.error(data.message);
      }
    }
    catch(error){
      toast.error(error.message);
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='add-doctor-form'>
      <p className='add-doctor-title'>Add Doctor</p>
      <div className='add-doctor-container'>
        <div className='add-doctor-image-section'>
          <label htmlFor="doc-img">
            <img className='add-doctor-upload-img' src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="" />
          </label>
          <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />
          <p>Upload doctor image</p>
        </div>
        
        <div className='add-doctor-details'>
          <div className='add-doctor-details-left'>
            <div className='form-group'>
              <p>Doctor Name</p>
              <input onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Name' required />
            </div>
            <div className='form-group'>
              <p>Doctor Email</p>
              <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder='Email' required />
            </div>
            <div className='form-group'>
              <p>Doctor Password</p>
              <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder='Password' required />
            </div>
            <div className='form-group'>
              <p>Experience</p>
              <select onChange={(e) => setExperience(e.target.value)} value={experience} name="experience" id="experience">
                <option value="1 Year">1 Year</option>
                <option value="2 Years">2 Years</option>
                <option value="3 Years">3 Years</option>
                <option value="4 Years">4 Years</option>
                <option value="5 Years">5 Years</option>
                <option value="6 Years">6 Years</option>
                <option value="7 Years">7 Years</option>
                <option value="8 Years">8 Years</option>
                <option value="9 Years">9 Years</option>
                <option value="10 Years">10 Years</option>
              </select>
            </div>
            <div className='form-group'>
              <p>Fees</p>
              <input onChange={(e) => {setFees(e.target.value)}} value={fees} type="number" placeholder='Fees' required />
            </div>
          </div>

          <div className='add-doctor-details-right'>
            <div className='form-group'>
              <p>Speciality</p>
              <select onChange={(e) => {setSpeciality(e.target.value)}} value={speciality} name="speciality" id="speciality">
                <option value="General physician">General physician</option>
                <option value="Gynecologist">Gynecologist</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Pediatricians">Pediatricians</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Gastroenterologist">Gastroenterologist</option>
              </select>
            </div>
            <div className='form-group'>
              <p>Education</p>
              <input onChange={(e) => {setDegree(e.target.value)}} value={degree} type="text" placeholder='Education' required/>
            </div>
            <div className='form-group'>
              <p>Address</p>
              <input onChange={(e) => {setAddress1(e.target.value)}} value={address1} type="text" placeholder='Address line 1' required/>
              <input onChange={(e) => {setAddress2(e.target.value)}} value={address2} type="text" placeholder='Address line 2' required/>
            </div>
          </div>
        </div>

        <div className='add-doctor-about'>
          <p>About Doctor</p>
          <textarea onChange={(e) => {setAbout(e.target.value)}} value={about} name="about" id="about" placeholder='Write about the doctor' rows={5} required></textarea>
        </div>

        <button type='submit' className='add-doctor-btn'>Add Doctor</button>
      </div>
    </form>
  )
}

export default AddDoctor