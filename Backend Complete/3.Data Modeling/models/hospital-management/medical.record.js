import mongoose from "mongoose";

const medicalRecordSchema=mongoose.Schema({

    allergies:{
        type:String,
        required:true
    },

    pastDisease:{
        type:String,
        required:true
    }
},{timestamps:true})

export const Record= mongoose.model("Record",medicalRecordSchema)