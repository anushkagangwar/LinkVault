
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");

const bookmarkRoutes = require("./routes/bookmarkRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/categories", categoryRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("LinkVault Backend is Running!");
});

// Database connection test
app.get("/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            success: true,
            message: "Supabase Database Connected!",
            time: result.rows[0].now
        });

    } catch (error) {
        console.error("Database Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
