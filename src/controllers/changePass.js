import User from "../models/user.model.js";
import ApiResponse from "../utils/apiResponce.js";
import AppError from "../utils/apiError.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { date } from "zod";
import sendEmail from "../utils/email.js";
const changePassword = async (req , res)=>{
    const id = req.userId ;
    const {  oldPassword ,newPassword} = req.body;
    const user = await User.findById(id);
    if(!user)throw new AppError(404 , "User does not exist");

    const comparePass =  await bcrypt.compare(oldPassword , user.password);
    if(!comparePass) throw new AppError(401 , "PassWord is Wrong");
     const newHashedPass = await bcrypt.hash(newPassword , 10);
     user.password = newHashedPass
     await user.save();
     res.status(200).json(new ApiResponse(200, "PassWord Updated Succesfully"))
    
}
const resetPassword = async (req, res) => {

    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        throw new AppError(404, "Email does not exist");
    }

    // 1. Generate original token
    const resetToken = crypto
        .randomBytes(32)
        .toString("hex");

    // 2. Hash token
    const secureData = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

    // 3. Set expiry
    const expiresAt = new Date(
        Date.now() + 15 * 60 * 1000
    );

    // 4. Save hash in database
    user.passwordResetToken = secureData;
    user.passwordResetExpires = expiresAt;

    await user.save();

    // 5. Create URL using ORIGINAL token
    const resetUrl =
        `http://localhost:5000/api/auth/reset-password/${resetToken}`;

    // 6. Send email
    await sendEmail({
        to: user.email,
        subject: "Password Reset",
        message: `Click this link to reset your password: ${resetUrl}`
    });

    // 7. Respond
    return res.status(200).json(
        new ApiResponse(
            200,
            "Password reset link sent to your email"
        )
    );
};
const confirmResetPasswod = async (req  , res)=>{
    const token  = req.params.token
    const {newPassword} = req.body
    const hashedtoken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne(
        {
            passwordResetToken:hashedtoken,
             passwordResetExpires : {
                    $gt: Date.now()
                    }
            }
    );
    if(!user)throw new AppError(400 , "Invalid or expired reset token");

    const hashedNewPass = await bcrypt.hash(newPassword, 10);
    
    user.password = hashedNewPass

    user.passwordResetToken = undefined 
    
    user.passwordResetExpires = undefined
    
    await user.save()
    
    res.status(200).json(new ApiResponse(200 , "Password Chnaged Succesfully"))
}
export  {changePassword  , resetPassword , confirmResetPasswod}