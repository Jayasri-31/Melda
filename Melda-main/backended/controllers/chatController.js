// const chatService = require("../services/chatService");

// // CREATE CHAT
// exports.createChat = async (req, res) => {
//   try {
//     const { title } = req.body;
//     const userId = req.user.id;

//     const chat = await chatService.createChat(title, userId);

//     res.json(chat);
//   } catch (err) {
//     res.status(500).json(err.message);
//   }
// };

// // SEND MESSAGE

// // GET MESSAGES
// exports.getMessages = async (req, res) => {
//   try {
//     const { chatId } = req.params;

//     const msgs = await chatService.getMessages(chatId);

//     res.json(msgs);
//   } catch (err) {
//     res.status(500).json(err.message);
//   }
// };
// // exports.sendMessage = async (req, res) => {

// //   try {
// //     const { chatId, text } = req.body;
// //     const userId = req.user.id;

// //     // 1. Save USER message first (optional but recommended)
// //     await chatService.saveMessage(chatId, userId, "user", text);

// //     // 2. Call AI API (IMPORTANT: this is your external bot)
// //     const aiReply = await chatService.getAIResponse(text);

// //     // 3. Save BOT response
// //     await chatService.saveMessage(chatId, userId, "assistant", aiReply);

// //     // 4. Send reply immediately to frontend
// //     res.json({
// //       reply: aiReply
// //     });

// //   } catch (err) {
// //     res.status(500).json(err.message);
// //   }
// // };
// // DELETE CHAT

// // DELETE CHAT

// exports.sendMessage = async (req, res) => {
//   try {
//     const { chatId, text } = req.body;

//     // ❌ DO NOT call chatService (it is broken)

//     // 1. fake AI response
//     const fakeReply = `AI: I received "${text}"`;

//     // 2. return response immediately
//     return res.json({
//       reply: fakeReply,
//     });

//   } catch (err) {
//     console.error("sendMessage error:", err);
//     return res.status(500).json({
//       error: err.message,
//     });
//   }
// };
// exports.deleteChat = async (req, res) => {
//   try {
//     const { chatId } = req.params;

//     if (!chatId) {
//       return res.status(400).json({ error: "chatId is required" });
//     }

//     console.log("🗑 deleteChat controller:", chatId);

//     await chatService.deleteChat(chatId);

//     return res.json({
//       success: true,
//       message: "Chat deleted"
//     });

//   } catch (err) {
//     console.error("❌ Controller deleteChat error:", err.message);
//     return res.status(500).json({ error: err.message });
//   }
// };


/////////////
//////////////////connecting with chatbot
//////////////////
////////////
////////////////////



// const chatService = require("../services/chatService");

// // CREATE CHAT
// exports.createChat = async (req, res) => {
//   try {
//     const { title } = req.body;
//     const userId = req.user.id;

//     const chat = await chatService.createChat(title, userId);

//     res.json(chat);
//   } catch (err) {
//     res.status(500).json(err.message);
//   }
// };

// // SEND MESSAGE

// // GET MESSAGES
// exports.getMessages = async (req, res) => {
//   try {
//     const { chatId } = req.params;

//     const msgs = await chatService.getMessages(chatId);

//     res.json(msgs);
//   } catch (err) {
//     res.status(500).json(err.message);
//   }
// };


// //const fetch = require("node-fetch"); // if node <18

// exports.sendMessage = async (req, res) => {
//   try {
//     const { chatId, text } = req.body;
//     const userId = req.user.id;

//     // 1. Save USER message
//     await chatService.saveMessage(chatId, userId, "user", text);

//     // 2. Call AI SERVER
//     const aiResponse = await fetch("http://127.0.0.1:3000/api/chat", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         user_message: text,
//         chatId: chatId,
//       }),
//     });

//     // 3. Parse response ONCE
//     const aiData = await aiResponse.json();

//     const aiReply = aiData.reply || "No AI response";

//     // 4. Save ASSISTANT message
//     await chatService.saveMessage(chatId, userId, "assistant", aiReply);

//     // 5. Return to frontend
//     return res.json({
//       reply: aiReply,
//     });

//   } catch (err) {
//     console.error("sendMessage error:", err);
//     return res.status(500).json({
//       error: err.message,
//     });
//   }
// };

// exports.deleteChat = async (req, res) => {
//   try {
//     const { chatId } = req.params;

//     if (!chatId) {
//       return res.status(400).json({ error: "chatId is required" });
//     }

//     console.log("🗑 deleteChat controller:", chatId);

//     await chatService.deleteChat(chatId);

//     return res.json({
//       success: true,
//       message: "Chat deleted"
//     });

//   } catch (err) {
//     console.error("❌ Controller deleteChat error:", err.message);
//     return res.status(500).json({ error: err.message });
//   }
// };

/////////////////////
/////////////////////
//////////////////////////
//////////////////////////////////////////
const db = require("../config/db"); // your mysql connection
const crypto = require("crypto");

// If Node <18 uncomment this:
// const fetch = require("node-fetch");


// ---------------------------
// CREATE CHAT
// ---------------------------
exports.createChat = async (req, res) => {
  try {
    const { title } = req.body;
    const userId = req.user.id;

    const chatId = crypto.randomUUID();

    await db.query(
      `INSERT INTO chats (id, title, user_id, created_at)
       VALUES (?, ?, ?, NOW())`,
      [chatId, title || "New Chat", userId]
    );

    res.json({
      success: true,
      chatId
    });

  } catch (err) {
    console.error("createChat error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getChats = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const [rows] = await db.query(
      `SELECT id, title, created_at
       FROM chats
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json(rows);

  } catch (err) {
    console.error("getChats error:", err);
    res.status(500).json({ error: err.message });
  }
};


// ---------------------------
// GET MESSAGES
// ---------------------------
exports.getMessages = async (req, res) => {
  try {
    const { chatId } = req.params;

    const [rows] = await db.query(
      `SELECT *
       FROM messages
       WHERE chat_id = ?
       ORDER BY created_at ASC`,
      [chatId]
    );

    res.json(rows);

  } catch (err) {
    console.error("getMessages error:", err);
    res.status(500).json({ error: err.message });
  }
};
;

exports.sendMessage = async (req, res) => {
  try {
    const { chatId, text } = req.body;
    const userId = req.user?.id;

    console.log("📩 Incoming request body:", req.body);
    console.log("🔐 User ID:", userId);

    // -------------------
    // VALIDATION
    // -------------------
    if (!chatId || !text) {
      console.log("❌ Missing chatId or text");
      return res.status(400).json({
        error: "chatId and text are required"
      });
    }

    if (!userId) {
      console.log("❌ Unauthorized user");
      return res.status(401).json({
        error: "Unauthorized: missing user"
      });
    }

    const userMessageId = crypto.randomUUID();

    // -------------------
    // 1. SAVE USER MESSAGE
    // -------------------
    console.log("💾 Saving user message...");
    await db.query(
      `INSERT INTO messages (id, chat_id, user_id, text, role, created_at)
       VALUES (?, ?, ?, ?, 'user', NOW())`,
      [userMessageId, chatId, userId, text]
    );
    console.log("✅ User message saved");

    // -------------------
    // 2. CALL AI SERVER
    // -------------------
    console.log("🤖 Calling AI server...");
    console.log("➡ Payload:", { user_message: text, chatId });

    const aiResponse = await fetch("http://127.0.0.1:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_message: text,
        chatId
      }),
    });

    console.log("📡 AI response status:", aiResponse.status);

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      console.log("❌ AI server error body:", errText);
      throw new Error("AI server error");
    }

    const aiData = await aiResponse.json();
    console.log("🤖 AI raw response:", aiData);

    const aiReply = aiData.reply || "No AI response";
    console.log("💬 Final AI reply:", aiReply);

    const aiMessageId = crypto.randomUUID();

    // -------------------
    // 3. SAVE AI MESSAGE
    // -------------------
    console.log("💾 Saving AI message...");
    await db.query(
      `INSERT INTO messages (id, chat_id, user_id, text, role, created_at)
       VALUES (?, ?, ?, ?, 'assistant', NOW())`,
      [aiMessageId, chatId, userId, aiReply]
    );
    console.log("✅ AI message saved");

    // -------------------
    // 4. RETURN RESPONSE
    // -------------------
    console.log("📤 Sending response to frontend:", aiReply);

    // res.json({
    //   reply: aiReply
    // });
    ////
    ////

    res.json({
  reply: aiData.reply,

  show_support: aiData.show_support || false,

  support_type: aiData.support_type || null,

  helplines: aiData.helplines || []
});

  } catch (err) {
    console.error("🔥 sendMessage error:", err);
    res.status(500).json({ error: err.message });
  }
};
// ---------------------------
// DELETE CHAT
// ---------------------------
exports.deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;

    if (!chatId) {
      return res.status(400).json({
        error: "chatId is required"
      });
    }

    // delete messages first (foreign key safe)
    await db.query(
      "DELETE FROM messages WHERE chat_id = ?",
      [chatId]
    );

    await db.query(
      "DELETE FROM chats WHERE id = ?",
      [chatId]
    );

    res.json({
      success: true,
      message: "Chat deleted"
    });

  } catch (err) {
    console.error("deleteChat error:", err);
    res.status(500).json({ error: err.message });
  }
};



// exports.renameChat = async (req, res) => {
//   try {
//     const { chatId, title } = req.body;

//     console.log("Rename request:", { chatId, title });

//     if (!chatId || !title) {
//       return res.status(400).json({
//         error: "chatId and title are required"
//       });
//     }

//     await db.query(
//       "UPDATE chats SET title = ? WHERE id = ?",
//       [title, chatId]
//     );

//     return res.json({
//       success: true,
//       chatId,
//       title
//     });

//   } catch (err) {
//     console.error("renameChat error:", err);
//     return res.status(500).json({
//       error: err.message
//     });
//   }
// };

exports.renameChat = async (req, res) => {
  try {
    const { chatId, title } = req.body;
console.log("🔥 rename route registered");
    console.log("Rename request:", { chatId, title });

    if (!chatId || !title) {
      return res.status(400).json({
        error: "chatId and title are required"
      });
    }

    const [result] = await db.query(
      "UPDATE chats SET title = ? WHERE id = ?",
      [title, chatId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        error: "Chat not found"
      });
    }

    return res.json({
      success: true,
      chatId,
      title
    });

  } catch (err) {
    console.error("renameChat error:", err);
    return res.status(500).json({
      error: err.message
    });
  }
};