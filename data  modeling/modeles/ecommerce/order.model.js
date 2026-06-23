import mongoose from "mongoose";
import { Product } from "./product.model";
const orderitemSchema = new mongoose.Schema({
    Product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },
    quantity:{
        type:number,
        require:true
    }
})

const orderSchema = new mongoose.Schema({
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    OrderItems: [orderitemSchema],
    

    totalAmount: { type: Number, required: true },
    shippingAddress: { type: String, required: true },

    status: { type: String, enum: ["pending", "shipped", "delivered"], default: "pending" }
}, { timestamps: true });

export const Order = mongoose.model("Order", orderSchema);