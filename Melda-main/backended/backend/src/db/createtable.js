// // user profile
// const db = require("./index");

// const createUsersTable = `
// CREATE TABLE IF NOT EXISTS users (
//     id BIGINT AUTO_INCREMENT PRIMARY KEY,

//     name VARCHAR(100) NOT NULL,
//     email VARCHAR(150) NOT NULL UNIQUE,
//     contact VARCHAR(20),
//     gender ENUM('male','female','other'),

//     password_hash VARCHAR(255) NOT NULL,
//     role ENUM('user','therapist','admin') DEFAULT 'user',

//     is_active BOOLEAN DEFAULT TRUE,

//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
// );
// `;

// db.query(createUsersTable, (err) => {
//   if (err) {
//     console.error("❌ Error creating users table:", err.message);
//   } else {
//     console.log("✅ Users table created successfully");
//   }
//   process.exit();
// });

// ////////////////////////////////


// /////////////////////////////////
const mysql = require("mysql2");
require("dotenv").config({ path: "../../.env" }); // 👈 FIX

//require("dotenv").config(); // loads .env from project root

console.log("🔥 create-table.js is running");

// 🔹 Create connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// 🔹 Connect to DB
connection.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
    process.exit(1);
  }

  console.log("✅ MySQL connected for migration");

  // ===============================
  // 1️⃣ Add premium columns
  // ===============================
  const addPremiumColumns = `
    ALTER TABLE users
    ADD COLUMN is_premium BOOLEAN DEFAULT FALSE,
    ADD COLUMN premium_expires_at DATETIME NULL;
  `;

  connection.query(addPremiumColumns, (err) => {
    if (err) {
      // Ignore if columns already exist
      if (err.code === "ER_DUP_FIELDNAME") {
        console.warn("⚠️ Premium columns already exist");
      } else {
        console.error("❌ Error adding premium columns:", err.message);
      }
    } else {
      console.log("✅ Premium columns added");
    }

    // ===============================
    // 2️⃣ Update gender ENUM
    // ===============================
    const updateGenderEnum = `
      ALTER TABLE users
      MODIFY COLUMN gender ENUM(
        'male',
        'female',
        'other',
        'prefer_not_to_say'
      );
    `;

    connection.query(updateGenderEnum, (err2) => {
      if (err2) {
        console.error("❌ Error modifying gender enum:", err2.message);
      } else {
        console.log("✅ Gender enum updated");
      }

      // ===============================
      // 3️⃣ Close connection
      // ===============================
      connection.end(() => {
        console.log("🔒 Migration finished, DB connection closed");
        process.exit(0);
      });
    });
  });
});
