
import { Bookmark, Folder, Heart, TrendingUp } from "lucide-react";

const StatsCards = ({ bookmarks = [], categories = [] }) => {
  const totalBookmarks = bookmarks.length;

  const totalFavorites = bookmarks.filter(
    (bookmark) => bookmark.is_favorite ?? bookmark.isFavorite
  ).length;

  const totalCategories = categories.length;

  const recentlyAdded = bookmarks.filter((bookmark) => {
    const createdAt = new Date(bookmark.created_at);
    const today = new Date();

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);

    return createdAt >= sevenDaysAgo && createdAt <= today;
  }).length;

  const stats = [
    {
      title: "Total Bookmarks",
      value: totalBookmarks,
      change: "All saved resources",
      icon: Bookmark,
      color: "emerald"
    },
    {
      title: "Collections",
      value: totalCategories,
      change: "Available categories",
      icon: Folder,
      color: "blue"
    },
    {
      title: "Favorites",
      value: totalFavorites,
      change: "Your favorite resources",
      icon: Heart,
      color: "rose"
    },
    {
      title: "Recently Added",
      value: recentlyAdded,
      change: "Last 7 days",
      icon: TrendingUp,
      color: "amber"
    }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="stat-card" key={stat.title}>
            <div className="stat-top">
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={20} />
              </div>
              <span className="stat-menu">•••</span>
            </div>

            <h2>{stat.value}</h2>
            <p className="stat-title">{stat.title}</p>
            <span className="stat-change">{stat.change}</span>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
