import express from "express";
import { createContact, getAllContacts, updateContactStatus, deleteContact } from "../controllers/contact.controller.js";
import { protect, admin } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public — anyone can submit a contact message
router.post("/", createContact);

// Admin — get all contact messages
router.get("/", protect, admin, getAllContacts);

// Admin — update status (read/replied)
router.put("/:id", protect, admin, updateContactStatus);

// Admin — delete a contact
router.delete("/:id", protect, admin, deleteContact);

export default router;
