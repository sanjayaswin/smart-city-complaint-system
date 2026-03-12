import mongoose from "mongoose";
import { MONGO_URI } from "./config.js";
import User from "./models/User.js";
import Complaint from "./models/Complaint.js";
import bcrypt from "bcryptjs";

const run = async () => {
  try {
    await mongoose.connect(MONGO_URI, {});

    await User.deleteMany({});
    await Complaint.deleteMany({});

    const password = await bcrypt.hash("password123", 10);

    const citizen = await User.create({
      name: "John Citizen",
      email: "citizen@example.com",
      phone: "1234567890",
      password,
      address: "123 Main St, Smart City",
      role: "citizen"
    });

    const authority = await User.create({
      name: "Municipal Officer",
      email: "authority@example.com",
      phone: "9876543210",
      password,
      address: "Municipal Office",
      role: "authority"
    });

    const admin = await User.create({
      name: "City Administrator",
      email: "admin@example.com",
      phone: "9999999999",
      password,
      address: "City HQ",
      role: "admin"
    });

    const complaints = await Complaint.insertMany([
      {
        user: citizen._id,
        title: "Potholes on Main Street",
        description: "Large potholes causing traffic and accidents.",
        category: "Road Damage / Potholes",
        location: "Main Street near City Mall",
        status: "Pending",
        timeline: [
          { status: "Pending", note: "Complaint submitted", updatedBy: citizen._id }
        ]
      },
      {
        user: citizen._id,
        title: "Garbage dump overflowing",
        description: "Garbage not collected for 5 days.",
        category: "Garbage Dump",
        location: "Sector 5, Block B",
        status: "In Progress",
        resolutionNotes: "Collection vehicle scheduled",
        timeline: [
          { status: "Pending", note: "Complaint submitted", updatedBy: citizen._id },
          { status: "In Progress", note: "Assigned to sanitation team", updatedBy: authority._id }
        ]
      }
    ]);

    console.log("Seed completed.");
    console.log("Users:");
    console.log({
      citizen: { email: citizen.email, password: "password123" },
      authority: { email: authority.email, password: "password123" },
      admin: { email: admin.email, password: "password123" }
    });
    console.log("Complaints inserted:", complaints.length);
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();

