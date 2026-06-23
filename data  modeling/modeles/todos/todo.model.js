import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({

   content:{
    type: String,
    require:true,
},
complete:{
    type:Boolean,
    default:false
},
createdby:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User"
},
subtodos:[
    {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Subtodo"
    }
]


},{timestamps:true})

export const Todo = mongoose.model("Todo",todoSchema)