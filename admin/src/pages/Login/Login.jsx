import { useState, useContext } from 'react'
import './Login.css'
import { AdminContext } from '../../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DoctorContext } from '../../context/DoctorContext';

const Login = () => {
    const [state,setState] = useState("admin");
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const {setAToken,url} = useContext(AdminContext);
    const {setDToken} = useContext(DoctorContext); 

    const onSubmitHandler = async(e) => {
        e.preventDefault();
        try{
            if(state === 'admin'){
                const {data} = await axios.post(url+'/api/admin/login',{email,password});
                if(data.success){
                    localStorage.setItem('aToken',data.token);
                    setAToken(data.token);
                    toast.success(data.message);
                }
                else{
                    toast.error(data.message);
                }
            }
            else{
                const {data} = await axios.post(url+'/api/doctor/login',{email,password});
                if(data.success){
                    localStorage.setItem('dToken',data.token);
                    setDToken(data.token);
                    toast.success(data.message);
                }
                else{
                    toast.error(data.message);
                }
            }
            
        }catch(error){
            toast.error(error.message);
        }
    }

  return (
    <div className='login'>
        <form onSubmit={onSubmitHandler} action="">
            <div>
                <p><span>{state}</span> Login</p>
                <div>
                    <p>Email</p>
                    <input onChange={(e) => {setEmail(e.target.value)}} value={email} type="email" placeholder='Enter Your Email' required />
                </div>
                <div>
                    <p>Password</p>
                    <input onChange={(e) => {setPassword(e.target.value)}} value={password} type="password" placeholder='Enter Your Password' required />
                </div>
                <button type='submit'>Login</button>
                {
                    state === 'admin'
                    ? <p>Login as Doctor<span onClick={() => {setState("doctor")}}>Click Here</span></p>
                    : <p>Login as Admin<span onClick={() => {setState("admin")}}>Click Here</span></p>
                }
            </div>
        </form>
    </div>
  )
}

export default Login