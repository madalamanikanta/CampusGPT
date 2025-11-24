// study plan routes

import express from "express";
import { createPlan, getLatestPlan } from "../controllers/planController.js";

const router = express.Router();

router.post("/", createPlan);
router.get("/", getLatestPlan);
router.get("/latest", getLatestPlan);

export default router;
