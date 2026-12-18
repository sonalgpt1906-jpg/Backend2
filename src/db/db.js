import mongoose from "mongoose"
import { DB_NAME } from "../constants.js"
 
const connectDB = async () => {
  try{
       const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
       console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);//mongoose ek returned object deta hai so ise ek variable me save krke console log krbao
  }catch(err){
    console.error("Error: ", err)
    process.exit(1);
  }
}
export default connectDB;
//
//assignment:
//process.exit
//connectionInstance.connection.host
