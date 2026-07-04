import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  Heading, 
  FileText, 
  Layers, 
  Tags, 
  PlusCircle, 
  Loader2, 
  X 
} from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";

import "./CreateThread.css";

function CreateThread() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tagsArray, setTagsArray] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Human-engineered Tag Processing Engine
  const handleTagKeyDown = (e) => {
    if (e.key === "," || e.key === "Enter") {
      e.preventDefault();
      const cleanTag = tagInput.trim().replace(/,/g, "");
      
      if (cleanTag && !tagsArray.includes(cleanTag) && tagsArray.length < 5) {
        setTagsArray([...tagsArray, cleanTag]);
        setTagInput("");
      } else if (tagsArray.length >= 5) {
        toast.warning("Maximum of 5 tags allowed.");
      }
    }
  };

  const removeTag = (tagToRemove) => {
    setTagsArray(tagsArray.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim() || !form.category) {
      toast.error("Please populate all required fields.");
      return;
    }

    setLoading(true);

    try {
      await API.post(
        "/threads",
        {
          ...form,
          tags: tagsArray,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success("Discussion launched successfully!");
      setTimeout(() => {
        navigate("/home");
      }, 1200);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to broadcast thread.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page-root">
      <Navbar />

      <div className="create-page">
        <div className="create-card animate-slide-up">
          <div className="create-header">
            <h1>Ask a Question</h1>
            <p>Formulate your programming problem explicitly to get targeted community responses.</p>
          </div>

          <form onSubmit={handleSubmit} className="premium-form">
            {/* Thread Title Field */}
            <div className="form-row">
              <label htmlFor="title">
                <Heading size={16} />
                <span>Question Title</span>
              </label>
              <div className={`form-input-container ${focusedField === "title" ? "focused" : ""}`}>
                <input
                  type="text"
                  id="title"
                  name="title"
                  placeholder="e.g., How to securely persist JWT inside an encrypted HttpOnly cookie state?"
                  value={form.title}
                  onFocus={() => setFocusedField("title")}
                  onBlur={() => setFocusedField("")}
                  onChange={handleChange}
                  maxLength={120}
                  required
                />
                <span className="char-counter">{form.title.length}/120</span>
              </div>
            </div>

            {/* Thread Detailed Description Field */}
            <div className="form-row">
              <label htmlFor="description">
                <FileText size={16} />
                <span>Detailed Description</span>
              </label>
              <div className={`form-input-container textarea-container ${focusedField === "description" ? "focused" : ""}`}>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe your error stack, unexpected behaviour, or system constraints..."
                  value={form.description}
                  onFocus={() => setFocusedField("description")}
                  onBlur={() => setFocusedField("")}
                  onChange={handleChange}
                  maxLength={2000}
                  required
                />
                <span className="char-counter">{form.description.length}/2000</span>
              </div>
            </div>

            {/* Category Dropdown Selector */}
            <div className="form-row">
              <label htmlFor="category">
                <Layers size={16} />
                <span>Space Category</span>
              </label>
              <div className={`form-input-container ${focusedField === "category" ? "focused" : ""}`}>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onFocus={() => setFocusedField("category")}
                  onBlur={() => setFocusedField("")}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled hidden>Select your core space environment...</option>
                  <option value="React">React Workspace</option>
                  <option value="Node.js">Node.js Engine</option>
                  <option value="MongoDB">MongoDB Ecosystem</option>
                  <option value="JavaScript">JavaScript Runtime</option>
                  <option value="Python">Python Ecosystem</option>
                  <option value="Java">Java Platform</option>
                </select>
              </div>
            </div>

            {/* Smart Micro-Interaction Tag Generator */}
            <div className="form-row">
              <label htmlFor="tags">
                <Tags size={16} />
                <span>Topic Tags</span>
              </label>
              <div className={`form-input-container ${focusedField === "tags" ? "focused" : ""}`}>
                <input
                  type="text"
                  id="tags"
                  placeholder="Type a tag and press 'Enter' or ','..."
                  value={tagInput}
                  onFocus={() => setFocusedField("tags")}
                  onBlur={() => setFocusedField("")}
                  onKeyDown={handleTagKeyDown}
                  onChange={(e) => setTagInput(e.target.value)}
                />
              </div>

              {/* Real-time Dynamic Tags Display */}
              {tagsArray.length > 0 && (
                <div className="tags-visualizer-row">
                  {tagsArray.map((tag) => (
                    <span key={tag} className="interactive-tag-pill">
                      #{tag}
                      <button type="button" onClick={() => removeTag(tag)}>
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Actions Submission Pipeline Control */}
            <div className="form-actions-bar">
              <button
                type="submit"
                className="submit-thread-btn"
                disabled={loading}
              >
                {loading ? (
                  <div className="btn-spinner-layout">
                    <Loader2 className="spinner" size={18} />
                    <span>Broadcasting Question...</span>
                  </div>
                ) : (
                  <>
                    <PlusCircle size={18} />
                    <span>Launch Discussion</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateThread;