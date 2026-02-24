import { verify } from 'crypto';
import mongoose from 'mongoose';
import { isDynamicPostpone } from 'next/dist/server/app-render/dynamic-rendering';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },  
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: { 
        type: String,
        required: true,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isAdmin:{
        type: Boolean,
        default: false,
    },
    forgotPasswordToken: {
        type: String,
    },
    forgotPasswordExpiry: {
        type: Date,
    },verifyToken: {
        type: String,
    },
    verifyTokenExpiry: {
        type: Date,
    }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;