// deadlines CRUD

import express from "express";
import { createDeadline, listDeadlines, updateDeadline, deleteDeadline } from "../controllers/deadlineController.js";

const router = express.Router();

router.post("/", createDeadline);
router.get("/", listDeadlines);
router.put("/:id", updateDeadline);
router.delete("/:id", deleteDeadline);

export default router;
