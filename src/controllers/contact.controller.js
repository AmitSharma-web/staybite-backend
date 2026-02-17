import Contact from "../models/contact.model.js";

// POST — Create a contact message (public)
export const createContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: "Name, email, and message are required" });
        }

        const contact = await Contact.create({ name, email, subject, message });
        res.status(201).json({ message: "Message sent successfully!", contact });
    } catch (error) {
        console.error("Contact creation error:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// GET — Get all contact messages (admin only)
export const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (error) {
        console.error("Error fetching contacts:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// PUT — Mark contact as read/replied (admin only)
export const updateContactStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const contact = await Contact.findByIdAndUpdate(id, { status }, { new: true });
        if (!contact) return res.status(404).json({ message: "Contact not found" });
        res.status(200).json(contact);
    } catch (error) {
        console.error("Error updating contact:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

// DELETE — Delete a contact message (admin only)
export const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findByIdAndDelete(id);
        if (!contact) return res.status(404).json({ message: "Contact not found" });
        res.status(200).json({ message: "Contact deleted" });
    } catch (error) {
        console.error("Error deleting contact:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
