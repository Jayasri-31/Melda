
const db = require("../config/db");
  console.log("hello frpm getchats function");


// // exports.getChats = async (req, res) => {
// //   console.log("hello frpm getchats function");

// //   try {
// //     console.log("nurhgkfbnlkrenrg");

// //     const userId = req.user.id;

// //     const [rows] = await db.query(
// //       `
// //       SELECT
// //         t.id,
// //         t.full_name,
// //         t.profile_image,
// //         MAX(tm.created_at) AS last_message_time,

// //         (
// //           SELECT message
// //           FROM therapist_messages
// //           WHERE patient_id = ?
// //             AND therapist_id = t.id
// //           ORDER BY created_at DESC
// //           LIMIT 1
// //         ) AS last_message

// //       FROM therapist_messages tm

// //       JOIN therapists t
// //         ON t.id = tm.therapist_id

// //       WHERE tm.patient_id = ?

// //       GROUP BY t.id, t.full_name, t.profile_image

// //       ORDER BY last_message_time DESC
// //       `,
// //       [userId, userId]
// //     );

// //     console.log(rows);

// //     return res.status(200).json({
// //       success: true,
// //       chats: rows || [],
// //     });

// //   } catch (error) {
// //     console.log("GET USER CHATS ERROR:", error);

// //     return res.status(500).json({
// //       success: false,
// //       error: error.message,
// //     });
// //   }
// // };

// exports.getChats = async (req, res) => {
//   try {
//     const userId = req.user.userId;

//     const [rows] = await db.query(
//       `
//       SELECT
//         t.id,
//         t.full_name,
//         t.profile_image,
//         MAX(tm.created_at) AS last_message_time,

//         (
//           SELECT message
//           FROM therapist_messages
//           WHERE patient_id = ?
//             AND therapist_id = t.id
//           ORDER BY created_at DESC
//           LIMIT 1
//         ) AS last_message

//       FROM therapist_messages tm
//       JOIN therapists t ON t.id = tm.therapist_id
//       WHERE tm.patient_id = ?
//       GROUP BY t.id, t.full_name, t.profile_image
//       ORDER BY last_message_time DESC
//       `,
//       [userId, userId]
//     );

//     return res.json({
//       success: true,
//       chats: rows || [],
//     });

//   } catch (err) {
//     console.log("GET CHATS ERROR:", err);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };


// exports.getMessages = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const { therapistId } = req.params;

//     const [messages] = await db.query(
//       `
//       SELECT
//         id,
//         sender AS \`from\`,
//         message AS text,
//         created_at

//       FROM therapist_messages

//       WHERE patient_id = ?
//       AND therapist_id = ?

//       ORDER BY created_at ASC
//       `,
//       [userId, therapistId]
//     );

//     res.json({
//       success: true,
//       messages,
//     });
//   } catch (error) {
//     console.log("GET USER MESSAGES ERROR:", error);

//     res.status(500).json({
//       success: false,
//       error: error.message,
//     });
//   }
// };

// /*
// -----------------------------------
// SEND MESSAGE
// -----------------------------------
// */
// exports.sendMessage = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const { therapistId } = req.params;

//     const { text } = req.body;

//     if (!text || text.trim() === "") {
//       return res.status(400).json({
//         success: false,
//         message: "Message is required",
//       });
//     }

//     await db.query(
//       `
//       INSERT INTO therapist_messages
//       (
//         therapist_id,
//         patient_id,
//         sender,
//         message
//       )
//       VALUES (?, ?, 'patient', ?)
//       `,
//       [therapistId, userId, text]
//     );

//     res.json({
//       success: true,
//       message: "Message sent",
//     });
//   } catch (error) {
//     console.log("SEND MESSAGE ERROR:", error);

//     res.status(500).json({
//       success: false,
//       error: error.message,
//     });
//   }
// };


exports.getChats = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const [rows] = await db.query(
      `
      SELECT
        t.id,
        t.full_name,
        t.profile_image,
        MAX(tm.created_at) AS last_message_time,

        (
          SELECT message
          FROM therapist_messages
          WHERE patient_id = ?
            AND therapist_id = t.id
          ORDER BY created_at DESC
          LIMIT 1
        ) AS last_message

      FROM therapist_messages tm
      JOIN therapists t ON t.id = tm.therapist_id
      WHERE tm.patient_id = ?

      GROUP BY t.id, t.full_name, t.profile_image

      ORDER BY last_message_time DESC
      `,
      [userId, userId]
    );

    return res.json({
      success: true,
      chats: rows || [],
    });

  } catch (err) {
    console.log("GET CHATS ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
exports.getMessages = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;
    const { therapistId } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const [rows] = await db.query(
      `
      SELECT
        id,
        sender AS \`from\`,
        message AS text,
        created_at
      FROM therapist_messages
      WHERE patient_id = ?
        AND therapist_id = ?
      ORDER BY created_at ASC
      `,
      [userId, therapistId]
    );

    return res.json({
      success: true,
      messages: rows || [],
    });

  } catch (err) {
    console.log("GET MESSAGES ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;
    const { therapistId } = req.params;
    const { text } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message required",
      });
    }

    await db.query(
      `
      INSERT INTO therapist_messages
      (therapist_id, patient_id, sender, message)
      VALUES (?, ?, 'patient', ?)
      `,
      [therapistId, userId, text]
    );

    return res.json({
      success: true,
      message: "sent",
    });

  } catch (err) {
    console.log("SEND ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};