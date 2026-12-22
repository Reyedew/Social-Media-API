import mongoose from "mongoose";

export const PostSchema = mongoose.Schema({
    userId:{type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    title: {type: String, required:true, minLength:3, maxLength:100},
    content:{type: String, required: true, minLength:1, maxLength:5000},
    likes:{type:[mongoose.Schema.Types.ObjectId], ref:"User", default: []}
   
},{timestamps: true})
export const Post = mongoose.model("Post", PostSchema)