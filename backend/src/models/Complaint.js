import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "Road Damage / Potholes",
        "Garbage Dump",
        "Drainage Issue",
        "Streetlight Damage",
        "Water Supply Issue",
        "Others"
      ],
      required: true
    },
    location: { type: String, required: true },
    image: { type: String }, // image URL or local path
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Escalated"],
      default: "Pending"
    },
    resolutionNotes: { type: String },
    assignedDepartment: { type: String },
    timeline: [
      {
        status: String,
        note: String,
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        updatedAt: { type: Date, default: Date.now }
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);

