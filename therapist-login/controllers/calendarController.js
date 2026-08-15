const db = require("../config/db");

exports.getSessions = async (req, res) => {
  try {
    const therapistId = req.user.therapistId;

    const [rows] = await db.query(
      `
      SELECT
        booking_requests.id,
        booking_requests.requested_date AS session_date,
        booking_requests.confirmed_slot,
        users.name AS patient_name

      FROM booking_requests

      JOIN users
        ON users.id = booking_requests.patient_id

      WHERE booking_requests.therapist_id = ?
      AND booking_requests.status = 'confirmed'

      ORDER BY booking_requests.requested_date ASC
      `,
      [therapistId],
    );

    res.json({
      success: true,
      sessions: rows,
    });
  } catch (error) {
    console.log("GET SESSIONS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
