require('dotenv').config();
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
   dateStrings: true , //on date cono issue get/del jounal entry by date

   waitForConnections: true,
  connectionLimit: 3,   // 🔥 VERY IMPORTANT (match your DB limit)
  queueLimit: 0

});

module.exports = pool.promise();   // ✅ IMPORTANT


// process.on("SIGINT", async () => {
//   console.log("\n🔴 Shutting down server...");
//   await closeDB();
//   process.exit(0);
// });

// // Handle Docker / production shutdown
// process.on("SIGTERM", async () => {
//   console.log("\n🔴 SIGTERM received...");
//   await closeDB();
//   process.exit(0);
// });

// // Export DB connection
// module.exports = db;