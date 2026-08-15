

// const express = require("express");
// const router = express.Router();

// const assessmentService = require("../services/assessment");

// // GET all assessments
// router.get("/", async (req, res) => {
//   try {
//     console.log("BASE /assessments HIT");

//     const result = await assessmentService.getAllAssessments();
//     console.log(result);
//     res.json(result);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // GET by ID
// router.get("/:id", async (req, res) => {
//   try {
//     console.log("ID ROUTE HIT");

//     const result = await assessmentService.getAssessmentById(req.params.id);
//     res.json(result);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // EVALUATE
// router.post("/evaluate", async (req, res) => {
//   try {
//     console.log("EVALUATE ROUTE HIT");

//     const result = await assessmentService.evaluateAssessment(req.body);
//     res.json(result);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();

const assessmentService = require("../services/assessment");

// GET all assessments
router.get("/", (req, res) => {
  try {
    const result = assessmentService.getAllAssessments();
    console.log(result);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET by ID
router.get("/:id", (req, res) => {
  try {
    const result = assessmentService.getAssessmentById(req.params.id);
    console.log("result succes from get:id");
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// EVALUATE (FIXED)
router.post("/evaluate", (req, res) => {
  try {
    const { assessmentId, answers } = req.body;

    if (!assessmentId || !answers) {
      return res.status(400).json({
        success: false,
        message: "assessmentId and answers are required",
      });
    }

    const result = assessmentService.evaluateAssessment(
      assessmentId,
      answers
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;