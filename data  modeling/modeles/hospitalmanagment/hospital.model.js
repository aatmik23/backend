import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    
    name: { type: String, required: true },
    address: { type: String, required: true },
    address2: { type: String, required: false },
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    specialization: [{ type: String, required: true }],


}, { timestamps: true });

export const Hospital = mongoose.model("Hospital", hospitalSchema);