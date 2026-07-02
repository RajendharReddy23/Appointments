import Doctor from '../models/doctorModel.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import appointmentModel from '../models/appointmnetModel.js'


const changeAvailability = async(req,res)=>{
    try{
        const {docId} = req.body;
        const docData = await Doctor.findById(docId);
        await Doctor.findByIdAndUpdate(docId,{
            available:!docData.available
        })
        res.json({success:true,message: !docData.available ? "Doctor is Available" : "Doctor is not Available"});
    }catch(error){
        console.log(error);
        res.json({success:false,message:"Internal Server Error"});
    }
}

const getDoctorsList = async(req,res) => {
    try{
        const doctors = await Doctor.find({}).select(['-password','-email']);
        res.json({success:true,doctors});
    }catch(error){
        console.log(error);
        res.json({success:false,message:"Internal Server Error"});
    }
}

//API for doctor login
const loginDoctor = async(req,res) => {
    try{
       const {email,password} = req.body;
       const doctor = await Doctor.findOne({email});
       
       if(!doctor){
        return res.json({success:false,message:"Doctor not found"});
       }
       const isMatch = await bcrypt.compare(password,doctor.password);
       if(!isMatch){
        return res.json({success:false,message:"Invalid credentials"});
       }
       const token = jwt.sign({id:doctor._id},process.env.JWT_SECRET,{expiresIn:"1d"})
       res.json({success:true,token,doctor});
    }
    catch(error){
        res.json({success:false,message: error.message});   
    }
}

//API to get doctor appointments
const appointmentsDoctor = async(req,res) => {
    try{
        const {docId} = req.body
        const appointments = await appointmentModel.find({docId})
        res.json({success:true,appointments})
    }
    catch(error){
        res.json({success:false,message:error.message});
    }
}

//API to mark appointment completed for doctor panel
const appointmentComplete = async(req,res) => {
    try {
        const {docId,appointmentId} = req.body
        const appointmentData = await appointmentModel.findById(appointmentId)

        if(appointmentData && appointmentData.docId == docId){
            await appointmentModel.findByIdAndUpdate(appointmentId,{isCompleted:true});
            return res.json({success:true,message:'Appointment Completed'});
        }
        else{
            return res.json({success:false,message:'Appointment Not Found'})
        }
    } catch (error) {
        return res.json({success:false,message:error.message})
    }
}

//API to cancel appointment in doc panel
const appointmentCancel = async(req,res) => {
    try {
        const {docId,appointmentId} = req.body
        const appointmentData = await appointmentModel.findById(appointmentId)

        if(appointmentData && appointmentData.docId == docId){
            await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true});
            return res.json({success:true,message:'Appointment Cancelled'});
        }
        else{
            return res.json({success:false,message:'Appointment Not Found'})
        }
    } catch (error) {
        return res.json({success:false,message:error.message})
    }
}

//API to get dashboard for doctor panel
const doctorDashboard = async(req,res) => {
    try {
        const {docId} = req.body
        const appointments = await appointmentModel.find({docId})
        let earnings = 0;

        appointments.map((item)=>{
            if(item.isCompleted || item.payment){
                earnings += item.amount
            }
        })

        let patients = []
        appointments.map((item) => {
            if(!patients.includes(item.userId)){
            patients.push(item.userId);
            }
        })

        const dashData = {
            earnings,
            appointments : appointments.length,
            patients : patients.length,
            latestAppointments : appointments.reverse().slice(0,5)
        }

        res.json({success:true,dashData})
    } catch (error) {
        res.json({success:false,message:error.message});
    }
}

//API to get doctor profile for Doctor Panel
const doctorProfile = async(req,res) => {
    try{
        const {docId} = req.body;
        const profileData = await Doctor.findById(docId).select('-password');

        res.json({success:true,profileData})
    }
    catch(error){
        res.json({success:false,message:error.message})
    }
}

//API to update doctor profile data from Doctor Panel
const updateDoctorProfile = async(req,res) => {
    try{
        const {docId,fees,address,available} = req.body
        await Doctor.findByIdAndUpdate(docId,{fees,address,available});

        res.json({success:true,message:"Profile Updated"});
    }
    catch(error){
        res.json({success:false,message:error.message});
    }
}

export {changeAvailability, getDoctorsList,loginDoctor,appointmentsDoctor,appointmentCancel,appointmentComplete,doctorProfile,updateDoctorProfile,doctorDashboard}
