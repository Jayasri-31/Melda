// const express = require("express");
// const cors = require("cors");

// require("dotenv").config();
// require("./db");

// const testRoutes = require("./routes/tesRoutes");

// const app = express();

// //app.use(cors());

// app.use(cors({
//   origin: "*", // allow requests from any device
//   methods: ["GET","POST","PUT","DELETE","OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"],
// }));

// app.options("*", cors());
// app.use(express.json());


// // mount routes
// app.use("/melda", testRoutes);

// // app.use("/", express.static("public"));

// // optional root route
// app.get("/", (req, res) => {
//   res.send("Backend running 🚀");
// });
// module.exports = app;
const express = require("express");
const cors = require("cors");

require("dotenv").config();
require("./db");

const testRoutes = require("./routes/tesRoutes");

const app = express();

/* ==============================
   CORS CONFIG
================================ */
// app.use(
//   cors({
//     origin: "*", // allow all (web, mobile, ngrok)
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );
app.use(cors({
  origin: "*", // or "http://localhost:8081"
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "ngrok-skip-browser-warning", // 🔥 THIS IS THE KEY
  ],
}));

/* ==============================
   MIDDLEWARE
================================ */
app.use(express.json());

/* ==============================
   API ROUTES (FIRST)
================================ */
app.use((req, res, next) => {
  console.log("➡️ HIT:", req.method, req.originalUrl);
  next();
});

app.use("/melda", testRoutes);
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

module.exports = app;
