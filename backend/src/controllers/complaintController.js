import Complaint from "../models/Complaint.js";
import { autoEscalateOverdueComplaints } from "../utils/autoEscalate.js";

export const createComplaint = async (req, res) => {
  try {
    const { title, description, category, location } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const complaint = await Complaint.create({
      user: req.user._id,
      title,
      description,
      category,
      location,
      image,
      status: "Pending",
      timeline: [
        {
          status: "Pending",
          note: "Complaint submitted",
          updatedBy: req.user._id
        }
      ]
    });

    return res.status(201).json(complaint);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getMyComplaints = async (req, res) => {
  try {
    await autoEscalateOverdueComplaints();

    const complaints = await Complaint.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .lean();

    return res.json(complaints);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate("user", "name email phone")
      .lean();

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    return res.json(complaint);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getAllComplaints = async (req, res) => {
  try {
    await autoEscalateOverdueComplaints();

    const { status, category, location, fromDate, toDate, search } = req.query;
    const query = {};

    if (status) query.status = status;
    if (category) query.category = category;
    if (location) query.location = new RegExp(location, "i");

    if (fromDate || toDate) {
      query.createdAt = {};
      if (fromDate) query.createdAt.$gte = new Date(fromDate);
      if (toDate) query.createdAt.$lte = new Date(toDate);
    }

    if (search) {
      query.$or = [
        { title: new RegExp(search, "i") },
        { description: new RegExp(search, "i") },
        { location: new RegExp(search, "i") }
      ];
    }

    const complaints = await Complaint.find(query)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 })
      .lean();

    return res.json(complaints);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, resolutionNotes, assignedDepartment } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    if (status) complaint.status = status;
    if (resolutionNotes) complaint.resolutionNotes = resolutionNotes;
    if (assignedDepartment) complaint.assignedDepartment = assignedDepartment;

    complaint.timeline.push({
      status: complaint.status,
      note: resolutionNotes || `Status updated to ${complaint.status}`,
      updatedBy: req.user._id,
      updatedAt: new Date()
    });

    await complaint.save();

    return res.json(complaint);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getEscalatedComplaints = async (req, res) => {
  try {
    await autoEscalateOverdueComplaints();

    const complaints = await Complaint.find({ status: "Escalated" })
      .populate("user", "name email phone")
      .sort({ createdAt: -1 })
      .lean();

    return res.json(complaints);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    await autoEscalateOverdueComplaints();

    const total = await Complaint.countDocuments();
    const pending = await Complaint.countDocuments({ status: "Pending" });
    const inProgress = await Complaint.countDocuments({ status: "In Progress" });
    const resolved = await Complaint.countDocuments({ status: "Resolved" });
    const escalated = await Complaint.countDocuments({ status: "Escalated" });

    const byCategory = await Complaint.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 }
        }
      }
    ]);

    const byMonth = await Complaint.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    return res.json({
      total,
      pending,
      inProgress,
      resolved,
      escalated,
      byCategory,
      byMonth
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

