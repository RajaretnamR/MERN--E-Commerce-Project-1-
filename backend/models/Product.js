import mongoose  from "mongoose";

const productSchema = new mongoose.Schema({
    title : {type:String , required:true},
    price : {type:Number , required:true},
    image : {type:String , required:true},
    rating: {type:Number , default: 0},
    stock : {type:Number , default:0},
    category : {type:String},
    description : {type:String , default: ""}

},
    {timestamps:true}

);

export const Product = mongoose.model("Product" , productSchema); 