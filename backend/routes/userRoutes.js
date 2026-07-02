import express from 'express'
import { loginUser, registerUser, getProfile, updateProfile,bookAppointment, listAppointment,paymentRazorpay,verifyRazorPay,cancelAppointment } from '../controllers/userController.js'
import authUser from '../middleware/authUser.js'
import upload from '../middleware/multer.js'

const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.post('/get-profile', authUser, getProfile)
userRouter.post('/update-profile', upload.single('imageFile'), authUser, updateProfile)
userRouter.post('/book-appointment',authUser,bookAppointment);
userRouter.post('/appointments',authUser,listAppointment);
userRouter.post('/cancel-appointment',authUser,cancelAppointment);
userRouter.post('/payment-razorpay',authUser,paymentRazorpay)
userRouter.post('/verify-razorpay',authUser,verifyRazorPay)

export default userRouter
