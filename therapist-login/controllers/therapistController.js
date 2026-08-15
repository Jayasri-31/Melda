const db = require("../config/db");

// GET PROFILE
exports.getTherapistProfile = async (req, res) => {
  try {
    console.log("========= PROFILE API HIT =========");

    console.log("REQ USER:", req.user);

    const therapistId = req.user?.therapistId;

    console.log("THERAPIST ID:", therapistId);

    if (!therapistId) {
      return res.status(400).json({ message: "Missing therapistId" });
    }

    const [rows] = await db.query("SELECT * FROM therapists WHERE id = ?", [
      therapistId,
    ]);

    console.log("DB ROWS:", rows);

    let therapist = rows[0];

    if (!therapist) {
      return res.status(404).json({ message: "Not found" });
    }

    // safe parsing
    if (typeof therapist.working_days === "string") {
      try {
        therapist.working_days = JSON.parse(therapist.working_days);
      } catch {
        therapist.working_days = therapist.working_days.split(",");
      }
    }

    return res.json({
      success: true,
      profile: therapist,
    });
  } catch (err) {
    console.log("GET PROFILE ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// UPDATE PROFILE
exports.updateTherapistProfile = async (req, res) => {
  try {
    const therapistId = req.user.therapistId;

    const {
      full_name,
      specialization,
      years_experience,
      session_price,
      session_duration,
      working_days,
    } = req.body;

    await db.query(
      `
      UPDATE therapists
      SET
        full_name = ?,
        specialization = ?,
        years_experience = ?,
        session_price = ?,
        session_duration = ?,
        working_days = ?,
        updated_at = NOW()
      WHERE id = ?
      `,
      [
        full_name,
        specialization,
        years_experience,
        session_price,
        session_duration,
        JSON.stringify(working_days),
        therapistId,
      ],
    );

    res.json({ success: true });
  } catch (err) {
    console.log("UPDATE PROFILE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
