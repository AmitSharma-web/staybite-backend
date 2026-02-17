import express from "express";
import { createFood, getAllFood, getFoodById, deleteFood, updateFood } from "../controllers/food.controller.js";

import { protect, admin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, admin, createFood);
router.get("/", getAllFood);
router.get("/:id", getFoodById);
router.put("/:id", protect, admin, updateFood);
router.delete("/:id", protect, admin, deleteFood);

export default router;
