import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    address: { type: String },
    role: {
      type: String,
      enum: ["citizen", "authority", "admin"],
      default: "citizen"
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

