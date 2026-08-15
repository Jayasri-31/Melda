// const db = require("../config/db");

// const db = require("../config/db");

// /*
//    Get all therapists (small card details)
// */
// exports.getAllTherapists = async (req, res) => {
//   try {
//     const [rows] = await db.query(`
//       SELECT
//         id,
//         full_name,
//         specialization,
//         years_experience,
//         therapy_type,
//         session_price,
//         profile_image
//       FROM therapists
//       ORDER BY created_at DESC
//     `);

//     return res.status(200).json({
//       success: true,
//       therapists: rows,
//     });
//   } catch (error) {
//     console.error("Get Therapists Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };

// /*
//    Get single therapist full profile
// */
// exports.getTherapistProfile = async (req, res) => {
//   try {
//     const therapistId = req.params.id;

//     const [rows] = await db.query(
//       `
//       SELECT 
//         id,
//         full_name,
//         email,
//         phone_code,
//         phone_number,
//         country,
//         timezone,
//         currency,
//         language,
//         therapy_type,
//         specialization,
//         years_experience,
//         about,
//         profile_image,
//         session_duration,
//         buffer_time,
//         languages,
//         session_price,
//         gender,
//         working_days,
//         work_start,
//         work_end
//       FROM therapists
//       WHERE id = ?
//       `,
//       [therapistId]
//     );

//     if (rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Therapist not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       therapist: rows[0],
//     });
//   } catch (error) {
//     console.error("Get Therapist Profile Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };
// // Get therapist profile for users
// // exports.getTherapistProfile = async (req, res) => {
// //   try {
// //     const therapistId = req.params.id;

// //     const [rows] = await db.query(
// //       `
// //       SELECT 
// //         id,
// //         full_name,
// //         email,
// //         phone_code,
// //         phone_number,
// //         country,
// //         timezone,
// //         currency,
// //         language,
// //         therapy_type,
// //         specialization,
// //         years_experience,
// //         about,
// //         profile_image,
// //         session_duration,
// //         buffer_time,
// //         languages,
// //         session_price,
// //         gender,
// //         working_days,
// //         work_start,
// //         work_end
// //       FROM therapists
// //       WHERE id = ?
// //       `,
// //       [therapistId]
// //     );

// //     if (rows.length === 0) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Therapist not found",
// //       });
// //     }

// //     return res.status(200).json({
// //       success: true,
// //       therapist: rows[0],
// //     });
// //   } catch (error) {
// //     console.error("Get Therapist Profile Error:", error);

// //     return res.status(500).json({
// //       success: false,
// //       message: "Server error",
// //     });
// //   }
// // };
const db = require("../config/db");

/*
   Get all therapists (small card details)
*/
exports.getAllTherapists = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        id,
        full_name,
        specialization,
        years_experience,
        therapy_type,
        session_price,
        languages,
        profile_image
      FROM therapists
      ORDER BY created_at DESC
    `);

    return res.status(200).json({
      success: true,
      therapists: rows,
    });
  } catch (error) {
    console.error("Get Therapists Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

/*
   Get single therapist full profile
*/
exports.getTherapistProfile = async (req, res) => {
  try {
    const therapistId = req.params.id;

    const [rows] = await db.query(
      `
      SELECT 
        id,
        full_name,
        email,
        phone_code,
        phone_number,
        country,
        timezone,
        currency,
        language,
        therapy_type,
        specialization,
        years_experience,
        about,
        profile_image,
        session_duration,
        buffer_time,
        languages,
        session_price,
        gender,
        working_days,
        work_start,
        work_end
      FROM therapists
      WHERE id = ?
      `,
      [therapistId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Therapist not found",
      });
    }

    return res.status(200).json({
      success: true,
      therapist: rows[0],
    });
  } catch (error) {
    console.error("Get Therapist Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};














