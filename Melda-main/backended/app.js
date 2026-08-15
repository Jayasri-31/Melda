
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ✅ allow both Expo web + ngrok
const allowedOrigins = [
  "http://localhost:8081",
  "https://aleisha-undemonstrational-maryalice.ngrok-free.dev"
];

const corsOptions = {
  origin: function (origin, callback) {
    // allow requests with no origin (mobile apps / Postman)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS: " + origin));
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};


// ✅ MUST be first
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
console.log("LOADING ROUTES...");
app.use("/melda/user", require("./routes/authRoutes"));
app.use("/melda/dairy", require("./routes/pagesRoutes"));

// 👇 THIS IS THE ONLY CORRECT MOUNT
app.use("/melda/assessments",require("./routes/selfassessmentRoutes"));
app.use("/melda/chat", require("./routes/chatRoutes"));

////
/////
////

const paymentRoutes =require("./payment/paymentRoutes");
app.use(
  "/melda/payments",
  paymentRoutes
);


const therapistMessageRoutes = require(
  "./TherapistRoutes/chatRoutes"
);

const userMessageRoutes = require(
  "./routes/therapistChatRoutes"
);

app.use(
  "/melda/therapist/messages",
  therapistMessageRoutes
);

app.use(
  "/melda/user/messages",
  userMessageRoutes
);
//app.use("/api/auth", require("./routes/therapistAuthRoutes"));
/////
////
////
///////////

console.log("server, to caht");

app.use("/melda/therapist",require("./routes/therapistRoutes"));
app.use("/melda/therapist/chats",require("./routes/therapistChatRoutes"));

const authRoutes = require("./TherapistRoutes/authRoutes");

app.use("/api/auth",require("./routes/therapistAuthRoutes"));
app.use("/api/auth", authRoutes);
//////////////
/////////////////////
///////////////////
//////////slotbooking//////////

app.use("/melda/user/slotBook",require("./routes/slotBookRoutes"));
/////////////
///
module.exports = app;
///////////////
/////////////////
// ///