import express from 'express'
import {getDoctorsList,loginDoctor,appointmentsDoctor,appointmentCancel,appointmentComplete,doctorProfile,updateDoctorProfile,doctorDashboard} from '../controllers/doctorController.js'
import authDoctor from '../middleware/authDoctor.js'

const doctorRouter = express.Router();

doctorRouter.get('/list',getDoctorsList);
doctorRouter.post('/login',loginDoctor);
doctorRouter.get('/appointments',authDoctor,appointmentsDoctor);
doctorRouter.post('/appointments/cancel',authDoctor,appointmentCancel);
doctorRouter.post('/appointments/complete',authDoctor,appointmentComplete);
doctorRouter.get('/dashboard',authDoctor,doctorDashboard);
doctorRouter.get('/profile',authDoctor,doctorProfile);
doctorRouter.post('/update-profile',authDoctor,updateDoctorProfile);

export default doctorRouter;