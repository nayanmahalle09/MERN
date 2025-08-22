import mongoose from "mongoose";

const doctorSchema=mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    Degree:{
        type:String,
        required:true
    },

     salary:{
        type:Number,
        required:true
    },

    experienceinYears:{
        type:Number,
        required:true
    },

    workedinHospitals:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Hospital"
        }
    ]


},{timestamps:true})



export const Doctor=mongoose.model("Doctor",doctorSchema)
