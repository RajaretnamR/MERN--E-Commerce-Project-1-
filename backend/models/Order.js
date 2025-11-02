import mongoose from "mongoose";


const orderSchema = new mongoose.Schema(
    {
        user: {type: mongoose.Schema.Types.ObjectId, ref:"User", required:true},
        items:[
            {
                productId:String,
                title:String,
                price:Number,
                qty:Number,
                image:String,
            }
        ],
        total:Number,
        status: {type:String, default:"PLACED"}
    }, {
        timestamps:true
    }
);

export const Order = mongoose.model("Order", orderSchema);