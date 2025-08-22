import mongoose from "mongoose";

const orderItemsSchema=mongoose.Schema({

    productId:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"Product",
       required:true
    },

    quantity:{
        type:Number,
        required:true
    }
})

const orderSchema=mongoose.Schema({

    orderPrice:{
        type:Number,
        required:true
    },

    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    address:{
        type:String,
        required:true
    },

    orderItems:{
        type:[orderItemsSchema]
    },

    status:{
        type:String,
        enum:["PENDING" ,"CANCELED","COMPLETED"],
        required:true,
        default:pending
    }

}, { timestamps:true })

export const Order= mongoose.model("Order",orderSchema)