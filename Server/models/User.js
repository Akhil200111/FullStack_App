import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
  Name: String,
  Email: String,
  Password: String,
  isVerified: {
    type: Boolean,
    default: false,
  },
  ProfilePicture: String,
  verificationToken: String,
  verifyTokenExpiry: Date,
  passwordResetToken: { type: String, default: "" },
});


const User =  mongoose.model("User", userSchema);
export default User;