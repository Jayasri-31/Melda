// const db = require("../config/db");

// // CREATE CHAT
// exports.createChat = async (title, userId) => {
//   try {
//     console.log("📥 createChat called:", { title, userId });

//     const [result] = await db.query(
//       `INSERT INTO chats (id, title, user_id)
//        VALUES (UUID(), ?, ?)`,
//       [title || "New Chat", userId]
//     );

//     console.log("✅ Chat created:", result);

//     return result;
//   } catch (err) {
//     console.error("❌ createChat error:", err.message);
//     throw err;
//   }
// };


// // SEND MESSAGE + AUTO TITLE
// exports.sendMessage = async (chatId, text, role, userId) => {
//   try {
//     console.log("📥 sendMessage called:", { chatId, text, role, userId });

//     // 1. insert message
//     const insertResult = await db.query(
//       `INSERT INTO messages (id, chat_id, text, role)
//        VALUES (UUID(), ?, ?, ?)`,
//       [chatId, text, role]
//     );

//     console.log("✅ Message inserted:", insertResult);

//     // 2. get chat title
//     const [chatRows] = await db.query(
//       `SELECT title FROM chats WHERE id = ? AND user_id = ?`,
//       [chatId, userId]
//     );

//     console.log("🔎 Chat lookup result:", chatRows);

//     if (!chatRows.length) {
//       console.log("⚠️ Chat not found for update");
//       throw new Error("Chat not found");
//     }

//     const currentTitle = chatRows[0].title;

//     // 3. auto-generate title
//     if (!currentTitle || currentTitle === "New Chat") {
//       const generatedTitle = text.trim().slice(0, 40);

//       console.log("✏️ Updating chat title:", generatedTitle);

//       await db.query(
//         `UPDATE chats SET title = ? WHERE id = ? AND user_id = ?`,
//         [generatedTitle, chatId, userId]
//       );

//       console.log("✅ Title updated");
//     }

//     return { success: true };
//   } catch (err) {
//     console.error("❌ sendMessage error:", err.message);
//     throw err;
//   }
// };


// // GET MESSAGES
// exports.getMessages = async (chatId) => {
//   try {
//     console.log("📥 getMessages:", chatId);

//     const [rows] = await db.query(
//       `SELECT * FROM messages
//        WHERE chat_id = ?
//        ORDER BY created_at ASC`,
//       [chatId]
//     );

//     console.log("📤 messages fetched:", rows.length);

//     return rows;
//   } catch (err) {
//     console.error("❌ getMessages error:", err.message);
//     throw err;
//   }
// };


// // DELETE CHAT

// // DELETE CHAT (SERVICE ONLY - NO req/res)
// exports.deleteChat = async (chatId) => {
//   try {
//     console.log("🗑 deleteChat service:", chatId);

//     // delete messages first
//     await db.query(
//       "DELETE FROM messages WHERE chat_id = ?",
//       [chatId]
//     );

//     // delete chat
//     const result = await db.query(
//       "DELETE FROM chats WHERE id = ?",
//       [chatId]
//     );

//     console.log("📊 affected rows:", result[0]?.affectedRows);

//     console.log("✅ Chat deleted from DB");

//     return true;

//   } catch (err) {
//     console.error("❌ Service deleteChat error:", err.message);
//     throw err;
//   }
// };


// exports.saveMessage = async (chatId, userId, role, text) => {
//   try {
//     console.log("📥 saveMessage called:", { chatId, userId, role, text });

//     // insert message
//     await db.query(
//       `INSERT INTO messages (id, chat_id, user_id, text, role)
//        VALUES (UUID(), ?, ?, ?, ?)`,
//       [chatId, userId, text, role]
//     );

//     return { success: true };
//   } catch (err) {
//     console.error("❌ saveMessage error:", err.message);
//     throw err;
//   }
// };