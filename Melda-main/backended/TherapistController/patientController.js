const db = require("../config/db");

exports.getPatients = async (req, res) => {
  try {
    const therapistId = req.user.therapistId;

    const [patients] = await db.query(
      `
      SELECT
        tp.id,
        tp.user_id,
        u.name,
        tp.status,
        tp.last_session_at
      FROM therapist_patients tp
      JOIN users u
        ON u.id = tp.user_id
      WHERE tp.therapist_id = ?
      ORDER BY tp.created_at DESC
    `,
      [therapistId],
    );

    return res.json(patients);
  } catch (error) {
    console.log("PATIENTS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
