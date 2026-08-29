import User from '../models/user.model.js'
import AppError from '../utils/apiError.js';
const isAdmin = async (req , res , next)=>{
        const id = req.userId ;
        const user = await User.findById(id);
        if(!user)throw new AppError(404 , "User Does not Exist")
        if(user.role !== 'admin'){
            throw new AppError(403 , "Forbidden Access")
        }
        next()
}

export default isAdmin