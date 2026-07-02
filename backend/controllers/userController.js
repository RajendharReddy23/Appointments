import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import User from '../models/userModel.js'
import userModel from '../models/userModel.js';
import {v2 as cloudinary} from 'cloudinary'
import razorpay from 'razorpay'
import Doctor from '../models/doctorModel.js'
import appointmentModel from '../models/appointmnetModel.js'
//api for register user
const registerUser = async(req,res)=>{
    try{
        const {name,email,password} =req.body;
        if(!name || !email || !password){
            return res.json({success:false,message:"Missing Details"})
        }
        if(!validator.isEmail(email)){
            return res.json({success:false,message:"Invalid Email"})
        }
        if(password.length < 8){
            return res.json({success:false,message:"Password too short"})
        }
        const userExists = await User.findOne({email});
        if(userExists){
            return res.json({success:false,message:"User already exists"})
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });
        const user = await newUser.save();

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
        res.json({success:true,token});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

const loginUser = async(req,res) => {
    try{
        const {email,password} = req.body;
        const user = await userModel.findOne({email});
        if(!user){
            return res.json({success:false,message:"User not found"})
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({success:false,message:"Invalid Password"})
        }
        const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
        res.json({success:true,token});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

//API to get user profile data
const getProfile = async(req,res) => {
    try{
        const {userId} = req.body;
        const userData = await userModel.findById(userId).select('-password')
        
        res.json({success:true,userData});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

//API to update user profile

const updateProfile = async (req,res) => {
    try{
        const {userId,name,phone,dob,gender} = req.body;
        let address = req.body.address;
        const imageFile = req.file;
        if(!name || !phone || !dob || !gender ){
            return res.json({success:false,message:"Missing Details"})
        }
        // Parse address if sent as a JSON string (multipart form-data sends everything as strings)
        let parsedAddress = address;
        try {
            if (typeof address === 'string') parsedAddress = JSON.parse(address);
        } catch(e) {
            // keep as-is if not valid JSON
        }
        await userModel.findByIdAndUpdate(userId,{$set:{name,phone,address:parsedAddress,dob,gender}});

        if(imageFile){
            // upload image into cloudinary
            const imageUpload = await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
            const imageUrl = imageUpload.secure_url

            await userModel.findByIdAndUpdate(userId,{image:imageUrl})
        }
        res.json({success:true,message:'profile updated successfully'})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// API to book appointment

const bookAppointment = async(req,res) => {
    try{
        const {userId,docId,slotDate,slotTime} = req.body;
        const docData = await Doctor.findById(docId).select('-password')

        if(!docData.available){
            return res.json({success:false,message:"Doctor is not available"})
        }
        let slots_booked = docData.slots_booked || {};

        if(slots_booked[slotDate]){
            if(slots_booked[slotDate].includes(slotTime)){
                return res.json({success:false,message:"Selected slot is already booked"})
            }
            else{
                slots_booked[slotDate].push(slotTime);
            }
        }
        else{
            slots_booked[slotDate] = [slotTime];
        }

        const userData = await userModel.findById(userId).select('-password');
        const docDataObj = docData.toObject();
        delete docDataObj.slots_booked;

        const appointmentData = {
            userId,
            docId,
            userData,
            docData: docDataObj,
            amount:docData.fees,
            slotDate,
            slotTime,
            date : Date.now()
        }
        const newAppointment = new appointmentModel(appointmentData);
        await newAppointment.save();

        await Doctor.findByIdAndUpdate(docId, { slots_booked });

        res.json({success:true,message:'appointment booked successfully'})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

//API to get user appointments for my frontend page

const listAppointment = async(req,res) => {
    try{
        const {userId} = req.body;
        const appointments = await appointmentModel.find({userId});
        res.json({success:true,appointments})
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

//API for cancel appointment
const cancelAppointment = async(req,res) => {
    try{
        const {userId,appointmentId} = req.body;
        const appointmentData = await appointmentModel.findById(appointmentId);
        //verify appointment user
        if(appointmentData.userId.toString() != userId){
            return res.json({success:false,message:"Unauthorized"});
        }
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


//API to make payment of appointment using razorpay

const razorpayInstance = new razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET
})
const paymentRazorpay = async(req,res) => {
    const {appointmentId} = req.body;
    const appointmentData = await appointmentModel.findById(appointmentId);

    if(!appointmentData || appointmentData.cancelled){
        return res.json({success:false,message:"Invalid Appointment"})
    }
    
    // creating options for razorpay options
    const options = {
        amount : appointmentData.amount * 100,
        currency : "INR",
        receipt : `receipt_order_${appointmentId}`,
        payment_capture : 1
    }
    try{
        const order = await razorpayInstance.orders.create(options);
        console.log(order);

        // save order id into appointment

        return res.json({success:true,message:"Appointment booked successfully",order});
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error.message});
    }
}

//API to verify payment of razorpay

const verifyRazorPay = async(req,res) => {
    try{
        const {razor_order_id} = req.body;
        const orderInfo = await razorpayInstance.orders.fetch(razor_order_id) 

        if(orderInfo.status == 'paid' || orderInfo.status == 'captured'){
            // Extract actual MongoDB appointment ID by stripping the receipt prefix
            const appointmentId = orderInfo.receipt.replace('receipt_order_', '');
            await appointmentModel.findByIdAndUpdate(appointmentId,{payment:true});
            return res.json({success:true,message:"Payment successful"})
        }
        else{
            return res.json({success:false,message:"Payment failed"})
        }
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:error.message});
    }
}

export {verifyRazorPay,registerUser,loginUser,getProfile,updateProfile,bookAppointment,listAppointment,cancelAppointment,paymentRazorpay}
