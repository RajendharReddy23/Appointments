/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */
import { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { toast } from 'react-toastify';
export const AppContext = createContext();

const AppContextProvider = (props) => {
    const currencySymbol = '$'
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [doctors,setDoctors] = useState([]);
    const [token,setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):false);
    const [userData,setUserData] = useState(false);

    const loadProfileData = useCallback(async() => {
        try{
            const {data} = await axios.post(`${backendUrl}/api/user/get-profile`,{},{headers:{token:localStorage.getItem('token')}});
            if(data.success){
                setUserData(data.userData);
            }
            else{
                toast.error(data.message);
            }
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    }, [backendUrl]);

    useEffect(()=>{
        if(token){
            loadProfileData();
        }
        else{
            setUserData(false);
        }
    },[token, loadProfileData]);

    const getDoctorsData = useCallback(async () => {
        try{
            const {data} = await axios.get(`${backendUrl}/api/doctor/list`);
            if(data.success){
                setDoctors(data.doctors);
            }
            else{
                toast.error(data.message);
            }
        }catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    }, [backendUrl]);

    
    const value = {
        doctors,getDoctorsData,currencySymbol,backendUrl,token,setToken,loadProfileData,userData,setUserData
    }

    useEffect(() => {
        getDoctorsData();
    },[getDoctorsData])
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider