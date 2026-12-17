
import { Search, Bell, Plus } from "lucide-react";

function Topbar({ onAddClick }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <span>Workspace</span>
        <span className="breadcrumb-divider">/</span>
        <span>Overview</span>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search bookmarks..." />
        </div>

        <button className="icon-button">
          <Bell size={19} />
        </button>

        <button className="add-link-btn" onClick={onAddClick}>
          <Plus size={18} />
          Add Link
        </button>
      </div>
    </header>
  );
}

export default Topbar;
