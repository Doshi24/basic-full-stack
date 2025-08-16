import mongoose from "mongoose";

const  userSchema  = new mongoose.Schema(
    {
        firstname :{
            type : String,
            required : true,
            index : true,
        },
        lastname :{
            type : String
        },
        email :{
            type : String,
            required : true,
            index : true,
        },
        password :{
            type : String,
            required : true,
        },
        Accesstoken :{
            type : String,
            required : true,
        }


    },
    {timestamps : true});


export const user = mongoose.model("user",userSchema)