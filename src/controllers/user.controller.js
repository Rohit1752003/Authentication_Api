import User from '../models/user.model.js'
import ApiResponse from '../utils/apiResponce.js'
import AppError from '../utils/apiError.js'
import bcrypt from "bcryptjs";
import {generateToken ,refreshToken} from '../utils/jwt.js';
const registerUser = async (req , res)=>{
        const {username , password , email} = req.body;
        const existingUser = await User.findOne({
            $or:[
                {username} , {email}
            ]
        })
        if(existingUser)throw new AppError(409 , "user already exist");
        const hashedPass = await bcrypt.hash(password , 10);
        const register = await User.create({
            username , password: hashedPass , email
        })
       
         console.log("Created" , register);
            register.password = undefined;
            return res.status(201).json(new ApiResponse(201 , "User Created succesfully" , register))

}
const loginUser = async (req , res)=>{
    const {email , password} = req.body;
    const user = await User.findOne({email})

    if(!user)throw new AppError(401 , "email does not exist")

    const checkExistingUser = await bcrypt.compare(password , user.password)
    if(!checkExistingUser){
        throw new AppError(401 , "Invalid email or password") 
    }
    const generateAccessToken = generateToken(user._id)

    const cookieOptions = {
    httpOnly: true,
    secure: false,
    sameSite: "strict"
};
    const generateRefreshToken = refreshToken(user._id)
      user.refreshToken = generateRefreshToken;
    await user.save()
res.cookie("refreshToken" ,generateRefreshToken , cookieOptions)
  
    res.status(200).json(new ApiResponse(
        200 , "Login Succesfull", {
            userId: user._id,
                username: user.username,
                email: user.email,
                AccessToken : generateAccessToken
        }
    ))
}
const getMe = async (req , res)=>{
    console.log("Authenticated user ID:", req.userId);
        const ID = req.userId
        const findDetailes =await  User.findById(ID).select('-password')
        if(!findDetailes)throw new AppError(404 , "Invalid email or password")
    return res.status(200).json(new ApiResponse(201 ,"User Detailes Fetch " ,findDetailes));
}
const loggOutUser = async (req , res)=>{
        const id = req.userId;
        const user = await User.findById(id)
        if(!user)throw new AppError(404 , "user Does not exist");
        user.refreshToken= undefined;
         await user.save();
        res.status(200).json(new ApiResponse(200 , "user LoggOut Succesfully" , user.refreshToken ))
       
}
export {registerUser , loginUser , getMe , loggOutUser}