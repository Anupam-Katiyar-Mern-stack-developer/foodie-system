import express from "express";
// =========================
// FOOD CONTROLLERS
// =========================

import { getFoods } from "../controllers/food/getFoods.controller.js";

import { getFoodBySlug } from "../controllers/food/getFoodBySlug.controller.js";

const router = express.Router();

router.get("/", getFoods);

router.get("/:foodSlug", getFoodBySlug);


export default router;
