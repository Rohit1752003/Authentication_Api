import app from './app.js'
import connectDB from './config/db.js'
import dotenv from 'dotenv'

dotenv.config({
    path : './.env'
})
const PORT  = process.env.PORT || 3000 

const startServer = async ()=>{
    try{
        await connectDB()
      app.listen(PORT, () => {
      console.log(`App is running on port ${PORT}`);
    });
    }catch(error){
        console.log("Failed to start server:", error.message)
    }
}
startServer()