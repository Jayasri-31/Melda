const db = require("../config/db");

exports.getChats = async (req, res) => {
  try {
    const therapistId = req.therapist.therapistId;

    const [rows] = await db.query(
      `
      SELECT 
        u.id,
        u.name,
        MAX(tm.created_at) as last_message_time
      FROM therapist_messages tm
      JOIN users u
        ON u.id = tm.patient_id
      WHERE tm.therapist_id = ?
      GROUP BY u.id
      ORDER BY last_message_time DESC
      `,
      [therapistId],
    );

    res.json(rows);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


exports.getMessages = async (req, res) => {
  try {
    const therapistId = req.therapist.therapistId;
    const patientId = req.params.patientId;

    const [rows] = await db.query(
      `
      SELECT 
        id,
        sender as \`from\`,
        message as text,
        created_at
      FROM therapist_messages
      WHERE therapist_id = ?
      AND patient_id = ?
      ORDER BY created_at ASC
      `,
      [therapistId, patientId],
    );

    res.json(rows);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const therapistId = req.therapist.therapistId;
    const patientId = req.params.patientId;

    const { message } = req.body;

    await db.query(
      `
      INSERT INTO therapist_messages
      (
        therapist_id,
        patient_id,
        sender,
        message
      )
      VALUES (?, ?, 'therapist', ?)
      `,
      [therapistId, patientId, message],
    );

    res.json({
      success: true,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
