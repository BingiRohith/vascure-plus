const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointment");
const auth = require("../middleware/auth");

/**
 * BOOK APPOINTMENT
 */
router.post("/book", async (req, res) => {
  try {
    const { patientName, phone, date, time } = req.body;

    if (!patientName || !phone || !date || !time) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const appointment = new Appointment({
      patientName,
      phone,
      date,
      time
    });

    await appointment.save();

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (error) {
    console.error("BOOK ERROR:", error);
    res.status(500).json({ message: "Error booking appointment" });
  }
});

/**
 * GET ALL APPOINTMENTS
 */
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    console.error("FETCH ERROR:", error);
    res.status(500).json({ message: "Error fetching appointments" });
  }
});

router.get("/test", (req, res) => {
  res.send("Appointments route working");
});

router.get("/all", auth, async (req, res) => {
  try {
    // 🔒 Allow only doctors
    if (req.user.role !== "doctor") {
      return res.status(403).json({ message: "Access denied" });
    }

    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json(appointments);

  } catch (error) {
    console.error("FETCH ALL ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
