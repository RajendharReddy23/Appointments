/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorContext = createContext()

const DoctorContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [dToken,setDToken] = useState(localStorage.getItem('dToken')?localStorage.getItem('dToken'):null);
    const [appointment,setAppointments] = useState([]);
    const [dashData,setDashData] = useState(false);
    const [profileData,setProfileData] = useState(false);

    const getAppointments = useCallback(async() => {
        try{
            const {data} = await axios.get(backendUrl+'/api/doctor/appointments',{headers:{dToken}});
            if(data.success){
                setAppointments(data.appointments);
            }
            else{
                toast.error(data.message);
            }
        }    
        catch(error){
            toast.error(error.message);
        }
    }, [backendUrl, dToken])

    const completeAppointment = useCallback(async(appointmentId) => {
        try {
           const {data} = await axios.post(backendUrl+'/api/doctor/appointments/complete',{appointmentId},{headers:{dToken}});
           if(data.success){
            toast.success(data.message);
            getAppointments();
           }
           else{
            toast.error(data.message);
           }
        } catch (error) {
            toast.error(error.message);
        }
    }, [backendUrl, dToken, getAppointments])

    const cancelAppointment = useCallback(async(appointmentId) => {
        try {
           const {data} = await axios.post(backendUrl+'/api/doctor/appointments/cancel',{appointmentId},{headers:{dToken}});
           if(data.success){
            toast.success(data.message);
            getAppointments();
           }
           else{
            toast.error(data.message);
           }
        } catch (error) {
            toast.error(error.message);
        }
    }, [backendUrl, dToken, getAppointments])

    const getDashData = useCallback(async() => {
        try {
            const {data} = await axios.get(backendUrl+'/api/doctor/dashboard',{headers:{dToken}});
            if(data.success){
                setDashData(data.dashData);
            }
            else{
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }, [backendUrl, dToken])

    const getProfileData = useCallback(async() => {
        try{
            const {data} = await axios.get(backendUrl+'/api/doctor/profile',{headers:{dToken}});
            if(data.success){
                setProfileData(data.profileData);
            }
            else{
                toast.error(data.message);
            }
        }
        catch(error){
            toast.error(error.message);
        }
    }, [backendUrl, dToken])

    const value = {
        dToken,
        setDToken,
        backendUrl, 
        getAppointments,
        appointment,
        setAppointments,
        cancelAppointment,
        completeAppointment,
        setDashData,
        dashData,
        getDashData,
        getProfileData,
        setProfileData,
        profileData
    };

    return(
        <DoctorContext.Provider value={value}>
            {props.children}
        </DoctorContext.Provider>
    )
}

export default DoctorContextProvider