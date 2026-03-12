import express from "express";
import multer from "multer";
import { UPLOAD_DIR } from "../config.js";
import { authMiddleware, requireRole } from "../middleware/auth.js";
import {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaintStatus,
  getEscalatedComplaints,
  getAnalytics
} from "../controllers/complaintController.js";
import fs from "fs";
import path from "path";

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  }
});

const upload = multer({ storage });

const router = express.Router();

// Citizen
router.post(
  "/",
  authMiddleware,
  requireRole(["citizen"]),
  upload.single("image"),
  createComplaint
);
router.get("/my", authMiddleware, requireRole(["citizen"]), getMyComplaints);

// Shared
router.get("/:id", authMiddleware, getComplaintById);

// Authority / Admin
router.get(
  "/",
  authMiddleware,
  requireRole(["authority", "admin"]),
  getAllComplaints
);
router.patch(
  "/:id/status",
  authMiddleware,
  requireRole(["authority", "admin"]),
  updateComplaintStatus
);

// Escalated + Analytics (admin / higher authority)
router.get(
  "/admin/escalated",
  authMiddleware,
  requireRole(["admin"]),
  getEscalatedComplaints
);
router.get(
  "/admin/analytics",
  authMiddleware,
  requireRole(["admin"]),
  getAnalytics
);

export default router;

