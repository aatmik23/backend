import mongoose from "mongoose";
        
const subtodoSchema = new mongoose.Schema({

    content:{
        type: String,
        require:true
    },
    complete:{
        type:Boolean,
        default:false
    },
    createdby:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }


},{timestamps:true})

export const Subtodo = mongoose.model("Subtodo",subtodoSchema)