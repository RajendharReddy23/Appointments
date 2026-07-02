import { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext';
import axios from 'axios'
import { toast } from 'react-toastify';

const Login = () => {

  const {backendUrl,token,setToken} = useContext(AppContext);
  const navigate = useNavigate();
  const [state, setState] = useState('Sign Up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try{
      if(state==='Sign Up'){
        const {data} = await axios.post(backendUrl + '/api/user/register', {email,password,name})
        if(data.success){
          localStorage.setItem('token',data.token);
          setToken(data.token);
          navigate('/')
        }
        else{
          toast.error(data.message)
        }
        
      }
      else{
        const {data} = await axios.post(backendUrl + '/api/user/login', {email,password})
        if(data.success){
          localStorage.setItem('token',data.token);
          setToken(data.token);
          navigate('/')
        }
        else{
          toast.error(data.message)
        }
      }
    }
    catch(error){
      toast.error(error.message)
    }
  }

useEffect(()=>{
  if(token){
    navigate('/')
  }
},[token, navigate]);


  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold text-gray-800'>{state === 'Sign Up' ? "Create Account" : "Login"}</p>
        <p className='text-gray-500 text-xs mb-2'>Please {state === 'Sign Up' ? 'create an account' : 'log in'} to book an appointment</p>
        
        {state === 'Sign Up' && (
          <div className='w-full'>
            <p className='text-gray-700 font-medium block'>Full Name</p>
            <input 
              className='border border-gray-300 rounded w-full p-2.5 mt-1 outline-none focus:border-primary transition-all duration-300'
              onChange={(e) => setName(e.target.value)} 
              value={name} 
              required 
              type='text' 
              placeholder='Enter your name'
            />
          </div>
        )}
        
        <div className='w-full'>
          <p className='text-gray-700 font-medium block'>Email</p>
          <input 
            className='border border-gray-300 rounded w-full p-2.5 mt-1 outline-none focus:border-primary transition-all duration-300'
            onChange={(e) => setEmail(e.target.value)} 
            value={email} 
            required 
            type='email' 
            placeholder='Enter your email'
          />
        </div>
        
        <div className='w-full'>
          <p className='text-gray-700 font-medium block'>Password</p>
          <input 
            className='border border-gray-300 rounded w-full p-2.5 mt-1 outline-none focus:border-primary transition-all duration-300'
            onChange={(e) => setPassword(e.target.value)} 
            value={password} 
            required 
            type='password' 
            placeholder='Enter your password'
          />
        </div>
        
        <button className='bg-primary text-white w-full py-3 rounded-md text-base mt-2 hover:bg-primary-dark transition-all duration-300 shadow cursor-pointer' type='submit'>
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </button>
        
        {state === 'Login' ? (
          <p className='text-gray-500 mt-2'>
            Don't have an account? 
            <span onClick={() => setState('Sign Up')} className='text-primary underline cursor-pointer pl-1 font-semibold'>Sign Up here</span>
          </p>
        ) : (
          <p className='text-gray-500 mt-2'>
            Already have an account? 
            <span onClick={() => setState('Login')} className='text-primary underline cursor-pointer pl-1 font-semibold'>Login here</span>
          </p>
        )}
      </div>
    </form>
  )
}

export default Login
