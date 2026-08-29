import express from 'express'
import router from './routes/userRoute.js'
import errorHandler from './middleware/errorHandler.js';
import cookieParser from 'cookie-parser';
const app = express();
app.use(express.json())
app.use(cookieParser())
app.get('/' , (req , res)=>{
    res.send("App is running ")
})
app.use('/api/auth', router)
app.use(errorHandler)
export default app;