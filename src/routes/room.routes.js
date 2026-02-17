import express from "express";
import { createRoom, getAllRooms, getRoomById, deleteRoom, updateRoom } from "../controllers/room.controller.js";

import { protect, admin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", protect, admin, createRoom);
router.get("/", getAllRooms);
router.get("/:id", getRoomById);
router.put("/:id", protect, admin, updateRoom);
router.delete("/:id", protect, admin, deleteRoom);

export default router;
