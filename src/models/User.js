import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    role: {
        type: String,
        enum: ['user', 'admin' , 'moderator'],
        default: 'user',
    },
    skills: {
        type: [String],
        default: [],
    },
    createdAt: {
        type: Date, 
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});    
export default mongoose.models.User || mongoose.model("User", userSchema);