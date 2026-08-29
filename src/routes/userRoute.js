import { Router } from "express";
import {registerUserSchema , forgotPasswordValidate , resetPasswordValidate} from '../middleware/validate.js'
import isAdmin from "../middleware/isAdmin.js";
import {registerUser ,loginUser , getMe , loggOutUser } from '../controllers/user.controller.js'
import admin from "../controllers/admin.controller.js";
import asyncHander from '../utils/asyncHandler.js'
import {verifyUser ,verifyRefreshToken } from "../middleware/auth.middleware.js";
import {changePassword , resetPassword  , confirmResetPasswod} from '../controllers/changePass.js'
import {refreshAccessToken} from '../controllers/refreshToken.js'
const router = Router();
router.post('/register' ,registerUserSchema, asyncHander(registerUser));
router.post(
    "/login",
    asyncHander(loginUser)
);
router.get('/me' ,verifyUser,asyncHander(getMe))
router.get('/admin' , verifyUser,isAdmin ,asyncHander(admin) );
router.put(
    '/change-password' ,
     verifyUser ,
      asyncHander(changePassword)
    )
router.post(
    "/forgot-password",forgotPasswordValidate,
    asyncHander(resetPassword)
);

router.put('/reset-password/:token',resetPasswordValidate, asyncHander(confirmResetPasswod));
router.post('/refresh-token' ,verifyRefreshToken, asyncHander(refreshAccessToken))
router.post('/loggout' , verifyUser ,asyncHander(loggOutUser))
export default router