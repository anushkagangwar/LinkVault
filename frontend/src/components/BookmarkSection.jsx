
import {
  ExternalLink,
  Star,
  Trash2
} from "lucide-react";

const BookmarkSection = ({
  bookmarks = [],
  onDelete,
  onToggleFavorite
}) => {
  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <h2>Recently Saved</h2>
          <p>Your latest additions to LinkVault.</p>
        </div>

        <span className="bookmark-count">
          {bookmarks.length} bookmarks
        </span>
      </div>

      <div className="bookmark-grid">
        {bookmarks.length === 0 ? (
          <div className="empty-bookmarks">
            <span>🔖</span>
            <h3>No bookmarks yet</h3>
            <p>Start building your personal digital library.</p>
          </div>
        ) : (
          bookmarks.map((bookmark) => {
            const isFavorite =
              bookmark.is_favorite ?? bookmark.isFavorite;

            const domain = (() => {
              try {
                return new URL(
                  bookmark.url.startsWith("http")
                    ? bookmark.url
                    : `https://${bookmark.url}`
                ).hostname.replace(/^www\./, "");
              } catch {
                return bookmark.url;
              }
            })();

            return (
              <article className="bookmark-card" key={bookmark.id}>
                <div className="bookmark-card-top">
                  <div className="website-icon">
                    {bookmark.title?.charAt(0)?.toUpperCase() || "🔖"}
                  </div>

                  <div className="bookmark-actions">
                    <button
                      onClick={() => onToggleFavorite(bookmark.id)}
                      aria-label="Toggle favorite"
                      className={isFavorite ? "favorite-active" : ""}
                    >
                      <Star
                        size={17}
                        fill={isFavorite ? "currentColor" : "none"}
                      />
                    </button>

                    <button
                      onClick={() => onDelete(bookmark.id)}
                      aria-label="Delete bookmark"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                <h3>{bookmark.title}</h3>

                <span className="bookmark-domain">
                  {domain}
                </span>

                <p className="bookmark-description">
                  {bookmark.description || "No description added."}
                </p>

                <div className="bookmark-footer">
                  <span className="bookmark-category">
                    {bookmark.category_name || "Uncategorized"}
                  </span>

                  <a
                    href={
                      bookmark.url?.startsWith("http")
                        ? bookmark.url
                        : `https://${bookmark.url}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${bookmark.title}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
};

export default BookmarkSection;
