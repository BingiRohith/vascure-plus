require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

/* BODY PARSING */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ROUTES */
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointments");
const orderRoutes = require("./routes/orderRoutes");

app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/orders", orderRoutes);

/* STATIC FILES */
app.use(express.static(__dirname, {
  etag: false,
  lastModified: false,
  maxAge: 0
}));

/* HOME */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

/* DB CONNECT */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));

/* START SERVER */
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
