
const pool = require("../config/db");

// GET all bookmarks
const getBookmarks = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                b.*,
                c.name AS category_name
            FROM bookmarks b
            LEFT JOIN categories c
            ON b.category_id = c.id
            ORDER BY b.created_at DESC
        `);

        res.status(200).json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (error) {
        console.error("Get Bookmarks Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch bookmarks"
        });
    }
};

// POST create bookmark
const createBookmark = async (req, res) => {
    try {
        const {
            title,
            url,
            description,
            category_id,
            is_favorite
        } = req.body;

        if (!title?.trim() || !url?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title and URL are required"
            });
        }

        const result = await pool.query(
            `INSERT INTO bookmarks
            (title, url, description, category_id, is_favorite)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                title.trim(),
                url.trim(),
                description?.trim() || null,
                category_id || null,
                is_favorite ?? false
            ]
        );

        res.status(201).json({
            success: true,
            message: "Bookmark created successfully",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Create Bookmark Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to create bookmark"
        });
    }
};

module.exports = {
    getBookmarks,
    createBookmark
};
