import mongoose from "mongoose";

export const FollowSchema = mongoose.Schema({
followerId:{type: mongoose.Schema.Types.ObjectId, ref:"User", required:true},
followingId:{type: mongoose.Schema.Types.ObjectId, ref:"User", required:true},
},{timestamps:true})

FollowSchema.index({followerId: 1, followingId: 1},{unique: true})
export const Follow = mongoose.model("Follow", FollowSchema)