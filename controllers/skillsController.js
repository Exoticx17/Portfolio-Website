const pool = require('../db');

// Create a new skill entry
const createSkill = async (req, res) => {
    const { title } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO skills (title) VALUES ($1) RETURNING *",
            [title]
        );
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Get all skills
const getAllSkills = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM skills");
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Get a single skill by ID
const getSkillsById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("SELECT * FROM skills WHERE id = $1", [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: "Skill not found" });
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Update a skill
const updateSkill = async (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    try {
        const result = await pool.query(
            "UPDATE skills SET title = $1 WHERE id = $2 RETURNING *",
            [title, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: "Skill not found" });
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

// Delete a skill
const deleteSkill = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query("DELETE FROM skills WHERE id = $1 RETURNING *", [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: "Skill not found" });
        res.json({ message: "Skill deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Database error" });
    }
};

module.exports = {
    createSkill,
    getAllSkills,
    getSkillsById,
    updateSkill,
    deleteSkill
}