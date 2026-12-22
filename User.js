import mongoose from "mongoose";


export const UserSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minLength: 3,
    maxLength: 30,
  },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  bio:{type: String, maxLength:250}
}, {timestamps: true});
export const User = mongoose.model("User", UserSchema)
