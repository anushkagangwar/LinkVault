
import {
  Code2,
  Palette,
  GraduationCap,
  BriefcaseBusiness,
  ArrowUpRight,
  Folder
} from "lucide-react";

const categoryIcons = {
  Development: { icon: Code2, color: "category-green" },
  Design: { icon: Palette, color: "category-purple" },
  Learning: { icon: GraduationCap, color: "category-blue" },
  Productivity: { icon: BriefcaseBusiness, color: "category-orange" },
};

const CategorySection = ({ categories = [], bookmarks = [] }) => {
  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <h2>Collections</h2>
          <p>Explore your saved resources by category.</p>
        </div>

        <button className="text-button">
          View all <ArrowUpRight size={15} />
        </button>
      </div>

      <div className="category-grid">
        {categories.length === 0 ? (
          <p>No collections available yet.</p>
        ) : (
          categories.map((category) => {
            const config = categoryIcons[category.name] || {
              icon: Folder,
              color: "category-green",
            };

            const Icon = config.icon;

            const count = bookmarks.filter(
              (bookmark) =>
                bookmark.category_id === category.id
            ).length;

            return (
              <div className="category-card" key={category.id}>
                <div className={`category-icon ${config.color}`}>
                  <Icon size={21} />
                </div>

                <div className="category-info">
                  <h3>{category.name}</h3>
                  <p>
                    {count} {count === 1 ? "saved link" : "saved links"}
                  </p>
                </div>

                <ArrowUpRight
                  className="category-arrow"
                  size={17}
                />
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};

export default CategorySection;
