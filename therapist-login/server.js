require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const patientRoutes = require("./routes/patientRoutes");
const chatRoutes = require("./routes/chatRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const requestRoutes = require("./routes/requestRoutes");
const messageRoutes = require("./routes/messageRoutes");
const calendarRoutes = require("./routes/calendarRoutes");
const therapistRoutes = require("./routes/therapistRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/schedule", scheduleRoutes);
app.use("/api/booking-requests", requestRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/calendar", calendarRoutes);
app.use("/api/therapist", therapistRoutes);

app.get("/", (req, res) => {
  res.send("MindCare Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
