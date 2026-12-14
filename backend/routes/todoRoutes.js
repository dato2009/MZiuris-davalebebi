import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";

import { editTodo, getTodo, getTodos } from "../controllers/todoController.js";

const router = express.Router();

router.get("/", requireAuth, getTodos);
router.get("/:id", requireAuth, getTodo);
router.patch("/:id", requireAuth, editTodo);

export default router;
