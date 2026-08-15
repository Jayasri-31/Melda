// const getAllAssessments = () => {
//   return { message: "All assessments fetched" };
// };

// const getAssessmentById = (id) => {
//   return { id, message: "Assessment fetched by id" };
// };

// const evaluateAssessment = (data) => {
//   return {
//     ok: true,
//     message: "Assessment evaluated",
//     input: data,
//   };
// };

// module.exports = {
//   getAllAssessments,
//   getAssessmentById,
//   evaluateAssessment,
// };


/////////////
//////////

const fs = require("fs");
const path = require("path");

// Load JSON once (fast + simple approach)
const dataPath = path.join(__dirname, "../models/self-assessment.json");
const assessmentData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

// GET ALL ASSESSMENTS
const getAllAssessments = () => {
  return {
    success: true,
    count: assessmentData.assessments.length,
    data: assessmentData.assessments.map(({ id, title, description }) => ({
      id,
      title,
      description,
    })),
  };
};

// GET SINGLE ASSESSMENT BY ID
const getAssessmentById = (id) => {
  const assessment = assessmentData.assessments.find(
    (a) => a.id === id
  );

  if (!assessment) {
    return {
      success: false,
      message: "Assessment not found",
    };
  }

  return {
    success: true,
    data: assessment,
  };
};

// EVALUATION LOGIC
const evaluateAssessment = (assessmentId, answers = []) => {
  const assessment = assessmentData.assessments.find(
    (a) => a.id === assessmentId
  );

  if (!assessment) {
    return {
      success: false,
      message: "Invalid assessment ID",
    };
  }

  // scoring logic
  let score = 0;

  assessment.questions.forEach((q, index) => {
    const answer = answers[index] || 1; // default "Never"

    // reverse scoring support
    const value = q.reverse
      ? 6 - answer
      : answer;

    score += value;
  });

  // find result band
  const result = assessment.results.find(
    (r) => score >= r.minScore && score <= r.maxScore
  );

  return {
    success: true,
    assessmentId,
    score,
    level: result?.level || "unknown",
    message: result?.message || "No result found",
    activities: result?.activities || [],
  };
};

module.exports = {
  getAllAssessments,
  getAssessmentById,
  evaluateAssessment,
};