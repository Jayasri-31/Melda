const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const diaryController = require("../controllers/dairyController");
router.use(authMiddleware);
router.get("/journals", diaryController.getJournals);
router.post("/journals", diaryController.createJournal);
router.delete("/journals/by-date/:date", diaryController.deleteByDate);
router.delete("/journals/:id", diaryController.deleteJournal);

//post, thoufh, date,,then get through all months
//get using date
// router.get("/todos", diaryController.getTodos);
// router.post("/todos", diaryController.createTodo);
// router.patch("/todos/:id/toggle", diaryController.toggleTodo);
// router.delete("/todos/:id", diaryController.deleteTodo);


module.exports = router;