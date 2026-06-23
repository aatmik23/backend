import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({

    name: { type: String, required: true },
    specialization: { type: String, required: true },
    salary: { type: Number, required: true },
    experience: { type: Number, default: 0, required: true },
    worksinhospital: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hospital",
            required: true  
        }
    ]


}, { timestamps: true });

export const Doctor = mongoose.model("Doctor", doctorSchema);