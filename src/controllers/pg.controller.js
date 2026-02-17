import PG from "../models/pg.model.js";

// Create PG
export const createPG = async (req, res) => {
    try {
        const pg = await PG.create(req.body);
        res.status(201).json(pg);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all PGs
export const getAllPGs = async (req, res) => {
    try {
        const pgs = await PG.find();
        res.status(200).json(pgs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get PG by ID
export const getPGById = async (req, res) => {
    try {
        const pg = await PG.findById(req.params.id);
        if (!pg) {
            return res.status(404).json({ message: "PG not found" });
        }
        res.status(200).json(pg);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update PG
export const updatePG = async (req, res) => {
    try {
        const pg = await PG.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!pg) {
            return res.status(404).json({ message: "PG not found" });
        }
        res.status(200).json(pg);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete PG
export const deletePG = async (req, res) => {
    try {
        const pg = await PG.findByIdAndDelete(req.params.id);
        if (!pg) {
            return res.status(404).json({ message: "PG not found" });
        }
        res.status(200).json({ message: "PG deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
