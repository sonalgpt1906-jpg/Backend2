import dotenv from "dotenv"
import { app } from "./app.js";

import connectDB from "./db/db.js"

dotenv.config({
  path: ".env"
})


connectDB()
.then(()=>{
  app.on("error",()=>{
    console.log("ERROR: ", error);
    throw error
  })
   app.listen(process.env.PORT || 8000, ()=>{
    console.log(` Server is listening at port : ${process.env.PORT}`);
    })
})
.catch((err)=>{

})