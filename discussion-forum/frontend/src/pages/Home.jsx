import { useEffect, useState } from "react";
import { 
  Search, 
  Compass, 
  Code, 
  Atom, 
  Server, 
  Database, 
  Terminal, 
  Coffee, 
  TrendingUp, 
  BarChart3, 
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react";
import API from "../services/api";

import Navbar from "../components/Navbar";
import ThreadCard from "../components/ThreadCard";

import "./Home.css";

function Home() {
  const [threads, setThreads] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // 1. WATCHER SYSTEM: Listens for page, search, or category changes to fetch data
  useEffect(() => {
    fetchThreads();
  }, [page, search, category]);

  const fetchThreads = async () => {
    try {
      const res = await API.get(
        `/threads?page=${page}&search=${search}&category=${category}`
      );
      setThreads(res.data.threads || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error("Error fetching discussions:", err);
    }
  };

  const vote = async (id, type) => {
    try {
      await API.post(
        `/votes/${id}`,
        { type },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      fetchThreads(); // Refreshes items on the current page to match vote weights
    } catch (err) {
      console.error("Error updates votes:", err);
    }
  };

  const getCategoryIcon = (name, isActive) => {
    const props = { size: 18, color: isActive ? "#ffffff" : "#64748b" };
    switch (name) {
      case "Programming": return <Code {...props} />;
      case "React": return <Atom {...props} />;
      case "Node.js": return <Server {...props} />;
      case "MongoDB": return <Database {...props} />;
      case "Python": return <Terminal {...props} />;
      case "Java": return <Coffee {...props} />;
      default: return <Compass {...props} />;
    }
  };

  const categoriesList = [
    { name: "All", value: "" },
    { name: "Programming", value: "Programming" },
    { name: "React", value: "React" },
    { name: "Node.js", value: "Node.js" },
    { name: "MongoDB", value: "MongoDB" },
    { name: "Python", value: "Python" },
    { name: "Java", value: "Java" },
  ];

  return (
    <div className="home-page-root">
      <Navbar />

      <div className="home-page">
        <div className="home-container">
          
          {/* LEFT SIDEBAR: Categories */}
          <aside className="sidebar">
            <h2 className="sidebar-title">Categories</h2>
            <div className="category-list">
              {categoriesList.map((cat) => {
                const isActive = category === cat.value;
                return (
                  <button
                    key={cat.name}
                    className={`category-item ${isActive ? "active-category" : ""}`}
                    onClick={() => {
                      setCategory(cat.value);
                      setPage(1); // Reset page to 1 when changing categories
                    }}
                  >
                    {getCategoryIcon(cat.name, isActive)}
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* MAIN CONTENT FEED */}
          <main className="main-content">
            {/* Search Module Bar */}
            <div className={`search-wrapper ${isSearchFocused ? "focused" : ""}`}>
              <Search className="search-icon" size={18} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search discussions, bugs, or architectural concepts..."
                className="search-box"
                value={search}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1); // Reset page to 1 on keyword search adjustments
                }}
              />
              {search && (
                <button className="clear-search-btn" onClick={() => { setSearch(""); setPage(1); }}>
                  <X size={14} />
                </button>
              )}
            </div>

            {/* List Pipeline */}
            <div className="threads-feed-wrapper">
              {threads.length === 0 ? (
                <div className="empty-box">
                  <div className="empty-graphic">
                    <HelpCircle size={40} color="#94a3b8" />
                  </div>
                  <h2>No discussions found</h2>
                  <p>Your search criteria did not match any active topics.</p>
                </div>
              ) : (
                threads.map((thread) => (
                  <ThreadCard key={thread._id} thread={thread} vote={vote} />
                ))
              )}
            </div>

            {/* 2. DYNAMIC PAGINATION SYSTEM OCCURRENCE: 
                Only rendered if total calculated pages inside the database context exceeds 1 */}
            {totalPages > 1 && (
              <div className="pagination-system">
                <button
                  className="page-btn"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)} // Decrements page state to fetch previous block
                >
                  <ChevronLeft size={16} />
                  <span>Prev</span>
                </button>

                <div className="page-indicator">
                  <span>{page}</span> / <span>{totalPages}</span>
                </div>

                <button
                  className="page-btn"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)} // Increments page state to fetch next block
                >
                  <span>Next</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </main>

          {/* RIGHT SIDEBAR: Widgets */}
          <aside className="right-sidebar">
            <div className="right-card widgets-card">
              <div className="widget-header">
                <TrendingUp size={16} color="#4f46e5" />
                <h2>Trending Topics</h2>
              </div>
              <div className="tags-cloud-grid">
                {["#React", "#NodeJS", "#MongoDB", "#JavaScript", "#WebDev", "#NextJS"].map(tag => (
                  <span key={tag} className="trend-tag">{tag}</span>
                ))}
              </div>
            </div>

            <div className="right-card widgets-card">
              <div className="widget-header">
                <BarChart3 size={16} color="#4f46e5" />
                <h2>Platform Space</h2>
              </div>
              <div className="stats-list-block">
                <div className="metric-row-item">
                  <span className="metric-label">Active Threads</span>
                  <span className="metric-value">{threads.length}</span>
                </div>
                <div className="metric-row-item">
                  <span className="metric-label">Engineers</span>
                  <span className="metric-value">120</span>
                </div>
                <div className="metric-row-item">
                  <span className="metric-label">Solutions</span>
                  <span className="metric-value">350</span>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}

export default Home;