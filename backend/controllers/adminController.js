import Doctor from "../models/doctorModel.js";
import bcrypt from "bcrypt"
import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs'
import validator from 'validator';
import jwt from 'jsonwebtoken';
import appointmentModel from "../models/appointmnetModel.js";
import userModel from "../models/userModel.js";


//api for adding doctor
const addDoctor = async (req, res) => {
    try{

        const {
            name,email,password,speciality,degree,experience,about,fees,address
        } = req.body
        const imageFile = req.file

        if(!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address || !imageFile){
            return res.json({success:false,message:"Missing Details"})
        }
        if(!validator.isEmail(email)){
            return res.json({success:false,message:"Invaild email"})
        }
        if(password.length < 8){
            return res.json({success:false,message:"Invaild Password must be 8"})
        }
        const doctor = await Doctor.findOne({email})
        if(doctor){
            return res.json({success:false,message:"Already Existed"})
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const imageUpload = await cloudinary.uploader.upload(imageFile.path,{resource_type : "image"});
        const imageUrl = imageUpload.secure_url;

        // Parse address if it is sent as stringified JSON
        let parsedAddress = address;
        try {
            if (typeof address === 'string') {
                parsedAddress = JSON.parse(address);
            }
        } catch (e) {
            // fallback if string is not JSON
        }

        const newDoctor = new Doctor({
            name,
            email,
            password:hashedPassword,
            image:imageUrl,
            speciality,
            degree,
            experience,
            about,
            fees,
            address: parsedAddress
        });

        await newDoctor.save();
        res.json({success:true,message:"Doctor Added"});

    }catch(error){
        console.log(error)
        return res.json({success:false,message:"Internal Server Error"})
    }
}

//API for admin login


const loginAdmin = async(req, res) =>{
    try{
        const {email,password} = req.body;
        
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            const token = jwt.sign({ role: 'admin', email }, process.env.JWT_SECRET, { expiresIn: '7d' })
            return res.json({success:true,token});
        }
        else{
            return res.json({success:false,message:"Invalid credentials"})
        }

    }catch(error){
        console.log(error)
        return res.json({success:false,message:"Internal Server Error"})
    }
}   

const allDoctorsList = async(req,res)=>{
    try{
        const doctors = await Doctor.find({}).select("-password")
        res.json({success:true,doctors})
    }catch(error){
        console.log(error)
        return res.json({success:false,message:"Internal Server Error"})
    }
}

//API to get all appointments list

const allAppointmentsList = async(req,res)=>{
    try{
        const appointments = await appointmentModel.find({});
        res.json({success:true,appointments})
    }
    catch(error){
        res.json({success:false,message:error.message})
    }
}

//API for appointment cancellation
const appointmentCancel = async(req,res) => {
    try{
        const {appointmentId} = req.body;
        const appointmentData = await appointmentModel.findById(appointmentId);
        await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true});
        
        //releasing doctor slot 
        const {docId,slotDate,slotTime} = appointmentData

        const doctorData = await Doctor.findById(docId);

        let slots_booked = doctorData.slots_booked;

        slots_booked[slotDate] = slots_booked[slotDate].filter(time => time != slotTime);

        await Doctor.findByIdAndUpdate(docId,{slots_booked:slots_booked})

        res.json({success:true,message:"Appointment cancelled successfully"})
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error.message});
    }
}

//API to get dashboard data for admin panel

const adminDashboard = async(req,res) => {
    try{
        const doctors = await Doctor.find({});
        const users = await userModel.find({});
        const appointments = await appointmentModel.find({});

        const dashData = {
            doctors : doctors.length,
            appointments : appointments.length,
            patients : users.length,
            latestAppointments : appointments.reverse().slice(0,5)

        }
        res.json({success:true,dashData})
    }catch(error){
        console.log(error)
        return res.json({success:false,message:error.message})
    }
}

export {addDoctor,loginAdmin,allDoctorsList,allAppointmentsList,appointmentCancel,adminDashboard};