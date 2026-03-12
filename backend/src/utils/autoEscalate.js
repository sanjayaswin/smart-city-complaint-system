import Complaint from "../models/Complaint.js";

// Escalate complaints that have been Pending or In Progress for more than 3 days
export const autoEscalateOverdueComplaints = async () => {
  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);

  await Complaint.updateMany(
    {
      status: { $in: ["Pending", "In Progress"] },
      createdAt: { $lte: threeDaysAgo }
    },
    {
      $set: { status: "Escalated" },
      $push: {
        timeline: {
          status: "Escalated",
          note: "Automatically escalated after 3 days without resolution",
          updatedAt: new Date()
        }
      }
    }
  );
};

