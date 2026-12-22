import mongoose from "mongoose"

export const SessionSchema = mongoose.Schema({
userId:{type:mongoose.Schema.Types.ObjectId, ref: "User", required:true},
tokenHash:{type: String, required:true, unique:true},
expiresAt: {type: Date, required: true}
},{timestamps: true})

SessionSchema.index({expiresAt:1 }, {expireAfterSeconds:0})
export const Session = mongoose.model("Session", SessionSchema)