const db = require("../config/db");

exports.getMessages = async (req, res) => {
  try {
    const therapistId = req.user.therapistId;

    const { patientId } = req.params;

    const [messages] = await db.query(
      `
      SELECT *
      FROM therapist_messages
      WHERE therapist_id = ?
      AND patient_id = ?
      ORDER BY created_at ASC
      `,
      [therapistId, patientId],
    );

    res.json(messages);
  } catch (error) {
    console.log("GET MESSAGES ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const therapistId = req.user.therapistId;

    const { patientId, message } = req.body;

    await db.query(
      `
      INSERT INTO therapist_messages
      (therapist_id, patient_id, sender, message)
      VALUES (?, ?, 'therapist', ?)
      `,
      [therapistId, patientId, message],
    );

    res.json({
      success: true,
    });
  } catch (error) {
    console.log("SEND MESSAGE ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
