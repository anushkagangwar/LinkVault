
const pool = require("../config/db");

// GET all categories
const getCategories = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM categories
            ORDER BY name ASC
        `);

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        console.error("Get Categories Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch categories"
        });
    }
};

module.exports = {
    getCategories
};
