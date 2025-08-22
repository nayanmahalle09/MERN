import dotenv from "dotenv";
dotenv.config(); 
import connectDB from "./db/db.js";
import {app} from "./app.js"

    
connectDB()

.then(
    app.listen(process.env.PORT || 8000 ,()=>{
            console.log(`Server listening on port : ${process.env.PORT}`)
    })
)
.catch((error)=>{
     console.log("MONGO DB connection Failed!!!!",error);
})