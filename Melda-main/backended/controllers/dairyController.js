const db = require("../config/db");
// GET /journals?month=YYYY-MM
// exports.getJournals = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const { month, date } = req.query;

//     let rows;

//     console.log("userId:", userId, "month:", month, "date:", date);

//     /**
//      * =========================
//      * CASE 1: SINGLE DATE QUERY
//      * /journals?date=2026-04-29
//      * =========================
//      */
//     if (date) {
//       if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
//         return res.status(400).json({ message: "Invalid date format. Use YYYY-MM-DD" });
//       }

//       [rows] = await db.query(
//         `SELECT id, entry_date, text
//          FROM journals
//          WHERE user_id = ?
//          AND entry_date = ?
//          ORDER BY entry_date`,
//         [userId, date]
//       );
//     }

//     /**
//      * =========================
//      * CASE 2: MONTH QUERY
//      * /journals?month=2026-04
//      * =========================
//      */
//     else if (month) {
//       if (!/^\d{4}-\d{2}$/.test(month)) {
//         return res.status(400).json({ message: "Invalid month format. Use YYYY-MM" });
//       }

//       const start = `${month}-01`;

//       const endDate = new Date(`${month}-01`);
//       endDate.setMonth(endDate.getMonth() + 1);
//       endDate.setDate(0);

//       const end = endDate.toISOString().slice(0, 10);

//       [rows] = await db.query(
//         `SELECT id, entry_date, text, color
//          FROM journals
//          WHERE user_id = ?
//          AND entry_date >= ?
//          AND entry_date <= ?
//          ORDER BY entry_date ASC`,
//         [userId, start, end]
//       );
//     }

//     /**
//      * =========================
//      * CASE 3: DEFAULT (LAST 60)
//      * =========================
//      */
//     else {
//       [rows] = await db.query(
//         `SELECT id, entry_date, text, color
//          FROM journals
//          WHERE user_id = ?
//          ORDER BY entry_date DESC
//          LIMIT 60`,
//         [userId]
//       );
//     }
// console.log(rows);
//     return res.json({ journals: rows });
//   } catch (err) {
//     console.error("❌ getJournals error:", err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

// exports.createJournal = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { entry_date, text, color = "default" } = req.body;

//     if (!entry_date || !text?.trim()) {
//       return res.status(400).json({ message: "entry_date and text are required" });
//     }

//     await db.query(
//       `INSERT INTO journals (user_id, entry_date, text, color)
//        VALUES (?, ?, ?, ?)
//        ON DUPLICATE KEY UPDATE 
//        text = VALUES(text),
//        color = VALUES(color)`,
//       [userId, entry_date, text.trim(), color]
//     );

//     const [[journal]] = await db.query(
//       `SELECT id, entry_date, text, color
//        FROM journals
//        WHERE user_id = ? AND entry_date = ?`,
//       [userId, entry_date]
//     );

//     res.status(201).json({ journal });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

exports.getJournals = async (req, res) => {
  try {
    const userId = req.user.id;

    const { month, date } = req.query;

    let rows;

    console.log("userId:", userId, "month:", month, "date:", date);

    /**
     * =========================
     * CASE 1: SINGLE DATE QUERY
     * /journals?date=2026-04-29
     * =========================
     */
    if (date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ message: "Invalid date format. Use YYYY-MM-DD" });
      }

      [rows] = await db.query(
        `SELECT id, entry_date, text
         FROM journals
         WHERE user_id = ?
         AND entry_date = ?
         ORDER BY entry_date`,
        [userId, date]
      );
    }

    /**
     * =========================
     * CASE 2: MONTH QUERY
     * /journals?month=2026-04
     * =========================
     */
    else if (month) {
      if (!/^\d{4}-\d{2}$/.test(month)) {
        return res.status(400).json({ message: "Invalid month format. Use YYYY-MM" });
      }

      const start = `${month}-01`;

      const endDate = new Date(`${month}-01`);
      endDate.setMonth(endDate.getMonth() + 1);
      endDate.setDate(0);

      const end = endDate.toISOString().slice(0, 10);

      [rows] = await db.query(
        `SELECT id, entry_date, text
         FROM journals
         WHERE user_id = ?
         AND entry_date >= ?
         AND entry_date <= ?
         ORDER BY entry_date ASC`,
        [userId, start, end]
      );
    }

    /**
     * =========================
     * CASE 3: DEFAULT (LAST 60)
     * =========================
     */
    else {
      [rows] = await db.query(
        `SELECT id, entry_date, text
         FROM journals
         WHERE user_id = ?
         ORDER BY entry_date DESC
         LIMIT 60`,
        [userId]
      );
    }

    console.log(rows);

    return res.json({ journals: rows });
  } catch (err) {
    console.error("❌ getJournals error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// POST /journals
exports.createJournal = async (req, res) => {
  try {
    const userId = req.user.id;
    const { entry_date, text } = req.body;

    if (!entry_date || !text?.trim()) {
      return res.status(400).json({ message: "entry_date and text are required" });
    }

    await db.query(
      `INSERT INTO journals (user_id, entry_date, text)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE 
       text = VALUES(text)`,
      [userId, entry_date, text.trim()]
    );

    const [[journal]] = await db.query(
      `SELECT id, entry_date, text
       FROM journals
       WHERE user_id = ? AND entry_date = ?`,
      [userId, entry_date]
    );

    res.status(201).json({ journal });
  } catch (err) {
    console.error("❌ createJournal error:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// DELETE /journals/:date
exports.deleteByDate = async (req, res) => {
  try {
    const userId = req.user.id;
    let { date } = req.params;

    // normalize just in case ISO comes
    date = date.split("T")[0];

    const [result] = await db.query(
      `DELETE FROM journals
       WHERE user_id = ?
       AND DATE(entry_date) = ?`,
      [userId, date]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "No journals found for this date" });
    }

    res.json({
      message: "All journals for that date deleted",
      deleted: result.affectedRows
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.deleteJournal = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const [result] = await db.query(
      `DELETE FROM journals WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Journal not found" });
    }

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
/* ─────────────────────────────
   TODOS
───────────────────────────── */

// GET /todos?date=YYYY-MM-DD
exports.getTodos = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.query;

    let rows;

    if (date) {
      [rows] = await db.query(
        `SELECT id, todo_date, text, done
         FROM todos
         WHERE user_id = ? AND todo_date = ?
         ORDER BY id`,
        [userId, date]
      );
    } else {
      [rows] = await db.query(
        `SELECT id, todo_date, text, done
         FROM todos
         WHERE user_id = ?
         ORDER BY todo_date DESC, id DESC
         LIMIT 100`,
        [userId]
      );
    }

    res.json({ todos: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// POST /todos
exports.createTodo = async (req, res) => {
  try {
    const userId = req.user.id;
    const { todo_date, text } = req.body;

    if (!todo_date || !text?.trim()) {
      return res.status(400).json({ message: "todo_date and text are required" });
    }

    const [result] = await db.query(
      `INSERT INTO todos (user_id, todo_date, text)
       VALUES (?, ?, ?)`,
      [userId, todo_date, text.trim()]
    );

    res.status(201).json({
      todo: {
        id: result.insertId,
        todo_date,
        text: text.trim(),
        done: 0
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// PATCH /todos/:id/toggle
exports.toggleTodo = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const [[todo]] = await db.query(
      `SELECT id, done
       FROM todos
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    if (!todo) {
      return res.status(404).json({ message: "Not found" });
    }

    const newDone = todo.done ? 0 : 1;

    await db.query(
      `UPDATE todos SET done = ? WHERE id = ?`,
      [newDone, id]
    );

    res.json({ id: Number(id), done: newDone });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// DELETE /todos/:id
exports.deleteTodo = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    await db.query(
      `DELETE FROM todos
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};