/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { createContext, useState, useCallback } from "react";
import { toast } from "react-toastify";

export const AdminContext = createContext()

const AdminContextProvider = (props) => {
    const [aToken,setAToken] = useState(localStorage.getItem('aToken')?localStorage.getItem('aToken'):'');
    const [doctors,setDoctors] = useState([]);
    const [appointments,setAppointments] = useState([]);
    const [dashData,setDashdata] = useState(false);
    
    const url = import.meta.env.VITE_BACKEND_URL;

    const getAllDoctors = useCallback(async() => {
        try{
            const {data} = await axios.post(url+'/api/admin/all-doctors',{},{headers:{Authorization:`Bearer ${aToken}`}});
            if(data.success){
                setDoctors(data.doctors);
            }
            else{
                toast.error(data.message);
            }
        }catch(error){
            console.log(error);
            toast.error(error.response?.data?.message || error.message);
        }
    }, [aToken, url])

    const changeAvailability = useCallback(async(docId) => {
        try{
            const {data} = await axios.post(url+'/api/admin/change-availability',{docId},{headers:{Authorization:`Bearer ${aToken}`}})
            if(data.success){
                await getAllDoctors();
                toast.success(data.message);
            }
            else{
                toast.error(data.message);
            }
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    }, [aToken, url, getAllDoctors])

    const getAllAppointments = useCallback(async() => {
        try{
            const {data} = await axios.get(url+'/api/admin/appointments',{headers:{Authorization:`Bearer ${aToken}`}});
            if(data.success){
                setAppointments(data.appointments);
            }
            else{
                toast.error(data.message);
            }
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    }, [aToken, url])

    const cancelAppointment = useCallback(async(appointmentId) => {
        try{
            const {data} = await axios.post(url+'/api/admin/appointment-cancel',{appointmentId},{headers:{Authorization:`Bearer ${aToken}`}})
            if(data.success){
                getAllAppointments();
                toast.success(data.message);
            }
            else{
                toast.error(data.message);
            }
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    }, [aToken, url, getAllAppointments])

    const getDashData = useCallback(async() => {
        try{
            const {data} = await axios.get(url+'/api/admin/dashboard',{headers:{Authorization:`Bearer ${aToken}`}});
            if(data.success){
                setDashdata(data.dashData);
            }
            else{
                toast.error(data.message)
            }
        }
        catch(error){
            toast.error(error.response?.data?.message || error.message);
        }
    }, [aToken, url])

    const value = {
        aToken,
        setAToken,
        getAllDoctors,
        doctors,
        changeAvailability,
        url,
        appointments,
        setAppointments,
        getAllAppointments,
        cancelAppointment,
        getDashData,
        dashData
    };

    return(
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider
