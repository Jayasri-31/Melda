
const db = require("../config/db");

exports.getMyRequests = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `
      SELECT br.*, t.full_name AS therapist_name
      FROM booking_requests br
      JOIN therapists t ON t.id = br.therapist_id
      WHERE br.patient_id = ?
      ORDER BY br.created_at DESC
      `,
      [userId]
    );

    res.json({
      success: true,
      requests: rows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};
// exports.createRequest = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { therapist_id } = req.body;

//     if (!therapist_id) {
//       return res.status(400).json({
//         success: false,
//         message: "therapist_id required",
//       });
//     }

//     const [result] = await db.query(
//       `
//       INSERT INTO booking_requests (patient_id, therapist_id, status)
//       VALUES (?, ?, 'pending')
//       `,
//       [userId, therapist_id]
//     );

//     res.json({
//       success: true,
//       message: "Request created",
//       requestId: result.insertId,
//     });
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ success: false });
//   }
// };

exports.createRequest = async (req, res) => {
  try {
    const patient_id = req.user.id;

    const {
      therapist_id,
      message,
      requested_date,
    } = req.body;

    if (!therapist_id) {
      return res.status(400).json({
        success: false,
        message: "therapist_id required",
      });
    }

    const [result] = await db.query(
      `
      INSERT INTO booking_requests
      (patient_id, therapist_id, message, requested_date)
      VALUES (?, ?, ?, ?)
      `,
      [patient_id, therapist_id, message || null, requested_date || null]
    );

    res.json({
      success: true,
      message: "Request created",
      requestId: result.insertId,
    });

  } catch (err) {
    console.log("CREATE REQUEST ERROR:", err);
    res.status(500).json({ success: false });
  }
};


exports.getSlots = async (req, res) => {
  try {
    const requestId = req.params.id;

    const [rows] = await db.query(
      `
      SELECT *
      FROM therapist_session_slots
      WHERE booking_request_id = ?
      AND status = 'locked'
      `,
      [requestId]
    );

    res.json({
      success: true,
      slots: rows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};

exports.confirmPayment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { slotId } = req.body;

    // 1. Get slot
    const [rows] = await db.query(
      `SELECT * FROM therapist_session_slots WHERE id = ?`,
      [slotId]
    );

    const slot = rows[0];

    if (!slot || slot.status !== "locked") {
      return res.status(400).json({
        success: false,
        message: "Slot not available",
      });
    }

    // 2. Mark as booked
    await db.query(
      `
      UPDATE therapist_session_slots
      SET status = 'booked',
          patient_id = ?
      WHERE id = ?
      `,
      [userId, slotId]
    );

    // 3. Update request
    await db.query(
      `
      UPDATE booking_requests
      SET status = 'confirmed'
      WHERE id = ?
      `,
      [slot.booking_request_id]
    );

    res.json({
      success: true,
      message: "Session booked successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};


exports.getMySessions = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      `
      SELECT ts.*, t.name AS therapist_name
      FROM therapist_session_slots ts
      JOIN therapists t ON t.id = ts.therapist_id
      WHERE ts.patient_id = ?
      AND ts.status = 'booked'
      ORDER BY ts.session_date DESC
      `,
      [userId]
    );

    res.json({
      success: true,
      sessions: rows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
};