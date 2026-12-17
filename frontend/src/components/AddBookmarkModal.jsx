
import { useState } from "react";
import { X, Link, Bookmark, FileText, Folder } from "lucide-react";

const AddBookmarkModal = ({ onClose, onAdd, categories = [] }) => {
  const [formData, setFormData] = useState({
    title: "",
    url: "",
    description: "",
    category_id: "",
    isFavorite: false
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.url.trim()) {
      setError("Title and URL are required.");
      return;
    }

    let finalUrl = formData.url.trim();

    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = `https://${finalUrl}`;
    }

    try {
      const parsedUrl = new URL(finalUrl);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Invalid URL");
      }

      setSaving(true);

      await onAdd({
        title: formData.title.trim(),
        url: parsedUrl.href,
        description: formData.description.trim(),
        category_id: formData.category_id || null,
        is_favorite: formData.isFavorite
      });

    } catch (err) {
      setError(
        err.message === "Invalid URL"
          ? "Please enter a valid website URL."
          : err.message || "Failed to save bookmark."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="bookmark-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">YOUR DIGITAL LIBRARY</span>
            <h2>Add New Bookmark</h2>
            <p>Save something worth coming back to.</p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              <Bookmark size={15} /> Bookmark Title
            </label>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. React Documentation"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Link size={15} /> Website URL
            </label>

            <input
              name="url"
              value={formData.url}
              onChange={handleChange}
              placeholder="https://example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <FileText size={15} /> Description
              <span className="optional-text">Optional</span>
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="What makes this link useful?"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>
              <Folder size={15} /> Collection
            </label>

            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
            >
              <option value="">Uncategorized</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <label className="favorite-option">
            <input
              type="checkbox"
              name="isFavorite"
              checked={formData.isFavorite}
              onChange={handleChange}
            />

            <span>Mark as favorite</span>
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-footer">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-button"
              disabled={saving}
            >
              <Bookmark size={16} />
              {saving ? "Saving..." : "Save Bookmark"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookmarkModal;
