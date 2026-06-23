import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
   name:{ type: String, required: true },
    age:{ type: Number, required: true },
    gender:{ type: String, enum: ["male", "female", "other"], required: true },
    bloodGroup:{ type: String, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], required: true },
    contactNumber:{ type: String, required: true },
    address:{ type: String, required: true },
    dignosewith:{ type: String, required: true },
    admitiedin:{ type: mongoose.Schema.Types.ObjectId, ref: "Hospital", required: true },
    medicalRecords:[{ type: mongoose.Schema.Types.ObjectId, ref: "MedicalRecord", required: true }],



}, { timestamps: true });

export const Patient = mongoose.model("Patient",patientSchema)