import mongoose from "mongoose";

export const CommentSchema = mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref:"User", required:true},
    postId:{type: mongoose.Schema.Types.ObjectId, ref:"Post", required:true},
    content: {type: String, required: true, minLength:1, maxLength: 1000}
},{timestamps: true})
export const Comment = mongoose.model("Comment", CommentSchema)