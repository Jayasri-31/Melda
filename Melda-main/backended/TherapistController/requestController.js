const db = require("../config/db");

// GET ALL REQUESTS
exports.getRequests = async (req, res) => {
  try {
    console.log("========= GET REQUESTS =========");

    console.log("REQ USER:");
    console.log(req.user);

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "No user in request",
      });
    }

    const therapistId = req.user.therapistId;

    console.log("THERAPIST ID:", therapistId);

    const [rows] = await db.query(
      `
      SELECT
        booking_requests.*,
        users.name AS patient_name
      FROM booking_requests
      JOIN users
        ON users.id = booking_requests.patient_id
      WHERE booking_requests.therapist_id = ?
      ORDER BY booking_requests.created_at DESC
      `,
      [therapistId],
    );

    // console.log("ROWS FROM DB:");
    // console.log(rows);

    console.log("ROW COUNT:", rows.length);

    res.json({
      success: true,
      requests: rows,
    });
  } catch (error) {
    console.log("GET REQUESTS ERROR:");
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
// SEND SLOTS
exports.sendSlots = async (req, res) => {
  try {
    const therapistId = req.user.therapistId;

    const requestId = req.params.id;

    const { patient_id, session_date, slots } = req.body;

    for (const slot of slots) {
      await db.query(
        `
        INSERT INTO therapist_session_slots (
          booking_request_id,
          therapist_id,
          patient_id,
          session_date,
          start_time,
          end_time,
          status,
          payment_expires_at
        )
        VALUES (?, ?, ?, ?, ?, ?, 'locked', DATE_ADD(NOW(), INTERVAL 15 MINUTE))
      `,
        [
          requestId,
          therapistId,
          patient_id,
          session_date,
          slot.start_time,
          slot.end_time,
        ],
      );
    }

    await db.query(
      `
      UPDATE booking_requests
      SET status = 'slots_sent'
      WHERE id = ?
    `,
      [requestId],
    );

    res.json({
      success: true,
      message: "Slots sent successfully",
    });
  } catch (error) {
    console.log("SEND SLOTS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// DECLINE REQUEST
exports.declineRequest = async (req, res) => {
  try {
    const requestId = req.params.id;

    await db.query(
      `
      UPDATE booking_requests
      SET status = 'declined'
      WHERE id = ?
    `,
      [requestId],
    );

    res.json({
      success: true,
      message: "Request declined",
    });
  } catch (error) {
    console.log("DECLINE REQUEST ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
