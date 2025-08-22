import mongoose from "mongoose";

const patientSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },

    contactNumber: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor", // Reference to Doctor schema
      required: true,
    },

    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital", // Reference to Hospital schema
      required: true,
    },

    medicalRecord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Record", // Reference to Medical Record schema
      required: true,
    },

    dateOfAdmission: {
      type: Date,
      default: Date.now,
    },

    discharged: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const Patient = mongoose.model("Patient", patientSchema);
