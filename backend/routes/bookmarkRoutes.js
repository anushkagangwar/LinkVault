const express = require("express");
const router = express.Router();

const {
    getBookmarks,
    createBookmark
} = require("../controllers/bookmarkController");

router.get("/", getBookmarks);
router.post("/", createBookmark);

module.exports = router;