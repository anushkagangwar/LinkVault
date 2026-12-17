
import { useState, useEffect } from "react";

import Topbar from "./components/Topbar";
import StatsCards from "./components/StatsCards";
import CategorySection from "./components/CategorySection";
import BookmarkSection from "./components/BookmarkSection";
import AddBookmarkModal from "./components/AddBookmarkModal";

import {
  getBookmarks,
  getCategories,
  createBookmark
} from "./api/bookmarkApi";

import "./App.css";

function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch bookmarks and categories
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [bookmarkResult, categoryResult] = await Promise.all([
        getBookmarks(),
        getCategories()
      ]);

      setBookmarks(bookmarkResult.data);
      setCategories(categoryResult.data);

    } catch (err) {
      console.error("Fetch Error:", err);
      setError(err.message || "Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add bookmark to database
  const addBookmark = async (newBookmark) => {
    try {
      const result = await createBookmark(newBookmark);

      const savedBookmark = {
        ...result.data,
        category_name:
          categories.find(
            (category) => category.id === result.data.category_id
          )?.name || null
      };

      setBookmarks((prev) => [savedBookmark, ...prev]);
      setShowModal(false);

    } catch (err) {
      console.error("Add Bookmark Error:", err);
      throw err;
    }
  };

  // Delete bookmark (database integration pending)
  const deleteBookmark = (id) => {
    setBookmarks((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Toggle favorite (database integration pending)
  const toggleFavorite = (id) => {
    setBookmarks((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              is_favorite: !(item.is_favorite ?? item.isFavorite)
            }
          : item
      )
    );
  };

  return (
    <div className="app-layout">
      <main className="main-content">
        <Topbar onAddClick={() => setShowModal(true)} />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <p className="welcome-label">YOUR PERSONAL LIBRARY</p>
              <h1>Welcome back!</h1>
              <p>Keep your favorite resources organized in one place.</p>
            </div>
          </section>

          {loading ? (
            <p>Loading your LinkVault library...</p>
          ) : error ? (
            <p className="form-error">{error}</p>
          ) : (
            <>
              <StatsCards
                bookmarks={bookmarks}
                categories={categories}
              />

              <CategorySection
                categories={categories}
                bookmarks={bookmarks}
              />

              <BookmarkSection
                bookmarks={bookmarks}
                onDelete={deleteBookmark}
                onToggleFavorite={toggleFavorite}
              />
            </>
          )}
        </div>
      </main>

      {showModal && (
        <AddBookmarkModal
          categories={categories}
          onClose={() => setShowModal(false)}
          onAdd={addBookmark}
        />
      )}
    </div>
  );
}

export default App;
