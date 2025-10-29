const pool = require('../db');

// Create a new experience entry
const createExperience = async (req, res) => {
    const { title, mainDescription, briefDescription, imageID } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO experiences (title, mainDescription, briefDescription, imageID) VALUES ($1, $2, $3, $4) RETURNING *",
            [title, mainDescription, briefDescription, imageID]
        );
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Get all experiences
const getAllExperience = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM experiences");
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Get a single experience by ID
const getExperienceById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("SELECT * FROM experiences WHERE id = $1", [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: "Skill not found" });
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Update an experience
const updateExperience = async (req, res) => {
    const { id } = req.params;
    const { title, mainDescription, briefDescription, imageID } = req.body;
    try {
        const result = await pool.query(
            "UPDATE experiences SET title = $1, mainDescription = $2, briefDescription = $3, imageID = $4 WHERE id = $5 RETURNING *",
            [title, mainDescription, briefDescription, imageID, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: "Experience not found" });
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Delete an experience
const deleteExperience = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("DELETE FROM experiences WHERE id = $1 RETURNING *", [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: "Skill not found" });
        res.json({ message: "Experience deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

module.exports = {
    createExperience,
    getAllExperience,
    getExperienceById,
    updateExperience,
    deleteExperience
}