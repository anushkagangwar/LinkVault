
const API_URL = "http://localhost:5000/api/bookmarks";
const CATEGORY_API_URL = "http://localhost:5000/api/categories";

// GET all bookmarks
export const getBookmarks = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch bookmarks");
    }

    return await response.json();
};

// CREATE bookmark
export const createBookmark = async (bookmarkData) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(bookmarkData),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to create bookmark");
    }

    return result;
};

// GET all categories
export const getCategories = async () => {
    const response = await fetch(CATEGORY_API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch categories");
    }

    return await response.json();
};
