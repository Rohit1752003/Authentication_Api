import ApiResponse from "../utils/apiResponce.js";
// import AppError from "../utils/apiError";

const admin = async (req , res)=>{
    console.log("Admin Controller")
    res.status(200).json( new ApiResponse(200 , "Welcome Admin"))
}
export default admin;