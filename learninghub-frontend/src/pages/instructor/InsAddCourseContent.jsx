import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./InstructorDashboard.css";

const AddCourseContent = () => {
  const [courseId, setCourseId] = useState("");
  const [module, setModule] = useState(0);
  const [content, setContent] = useState("");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    setMessageType("");

    const newContent = {
      courseId: courseId,
      module: module,
      description: content,
      link: link,
    };

    axios
      .post("http://localhost:8083/course-content", newContent)
      .then((response) => {
        setMessage("Course content added successfully!");
        setMessageType("success");
        // Clear the form fields
        setCourseId("");
        setModule(0);
        setContent("");
        setLink("");
      })
      .catch((error) => {
        setMessage("Error adding course content.");
        setMessageType("error");
        console.error("There was an error adding the course content!", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <div className="modern-add-course-content">
      {/* Modern Navigation */}
      <nav className="modern-instructor-nav">
        <div className="nav-content">
          <div className="logo-section">
            <i className="fas fa-chalkboard-teacher"></i>
            <span className="logo-text">Instructor Portal</span>
          </div>
          <div className="nav-controls">
            <div className="user-profile">
              <span className="user-name">Add Course Content</span>
            </div>
            <Link to="/instructor-dashboard" className="back-btn-modern">
              <i className="fas fa-arrow-left"></i>
              Back to Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="modern-main-layout">
        {/* Sidebar */}
        <aside className="modern-sidebar">
          <div className="sidebar-content">
            <div className="sidebar-menu">
              <Link to="/instructor-dashboard" className="menu-item-modern">
                <i className="fas fa-tachometer-alt"></i>
                <span>Dashboard</span>
              </Link>
              <Link to="/InsAddCourse" className="menu-item-modern">
                <i className="fas fa-plus-circle"></i>
                <span>Add Courses</span>
              </Link>
              <div className="menu-item-modern active">
                <i className="fas fa-book"></i>
                <span>Course Content</span>
              </div>
              <div className="menu-item-modern">
                <i className="fas fa-chart-line"></i>
                <span>Analytics</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="modern-content-area">
          <div className="form-header-modern">
            <div className="header-content">
              <h1>Add Course Content</h1>
              <p>Enhance your course with modules, descriptions, and resources</p>
            </div>
            <div className="header-icon">
              <i className="fas fa-book"></i>
            </div>
          </div>

          {message && (
            <div className={`message-banner ${messageType}-message`}>
              <i className={`fas ${messageType === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
              <span>{message}</span>
            </div>
          )}

          <div className="form-card-modern">
            <form onSubmit={handleSubmit} className="content-form-modern">
              <div className="form-grid">
                <div className="form-group-modern">
                  <label htmlFor="courseId" className="form-label required">
                    Course ID
                  </label>
                  <input
                    type="text"
                    id="courseId"
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                    placeholder="Enter the course ID"
                    className="form-input"
                    required
                  />
                  <span className="form-help">The unique identifier for the course</span>
                </div>

                <div className="form-group-modern">
                  <label htmlFor="module" className="form-label required">
                    Module Number
                  </label>
                  <div className="input-with-icon">
                    <i className="fas fa-layer-group"></i>
                    <input
                      type="number"
                      id="module"
                      value={module}
                      onChange={(e) => setModule(parseInt(e.target.value))}
                      placeholder="Module sequence"
                      className="form-input"
                      min="0"
                      required
                    />
                  </div>
                  <span className="form-help">Sequential number for this module</span>
                </div>

                <div className="form-group-modern full-width">
                  <label htmlFor="content" className="form-label required">
                    Content Description
                  </label>
                  <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Describe the module content, learning objectives, and key topics..."
                    className="form-textarea"
                    rows="6"
                    required
                  />
                  <span className="form-help">Detailed description of what students will learn in this module</span>
                </div>

                <div className="form-group-modern full-width">
                  <label htmlFor="link" className="form-label">
                    Resource Link
                  </label>
                  <div className="input-with-icon">
                    <i className="fas fa-link"></i>
                    <input
                      type="url"
                      id="link"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      placeholder="https://example.com/resource"
                      className="form-input"
                    />
                  </div>
                  <span className="form-help">Optional link to external resources, videos, or documents</span>
                </div>
              </div>

              <div className="form-actions-modern">
                <button 
                  type="button" 
                  className="btn-secondary-modern"
                  onClick={() => {
                    setCourseId("");
                    setModule(0);
                    setContent("");
                    setLink("");
                    setMessage("");
                  }}
                >
                  <i className="fas fa-eraser"></i>
                  Clear Form
                </button>
                <button 
                  type="submit" 
                  className="btn-primary-modern"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Adding Content...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-plus-circle"></i>
                      Add Content
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Quick Guide */}
          <div className="guide-card-modern">
            <div className="guide-header">
              <i className="fas fa-info-circle"></i>
              <h3>Content Creation Guide</h3>
            </div>
            <div className="guide-content">
              <div className="guide-item">
                <div className="guide-icon">
                  <i className="fas fa-hashtag"></i>
                </div>
                <div className="guide-text">
                  <h4>Course ID</h4>
                  <p>Use the exact course ID from your created courses</p>
                </div>
              </div>
              <div className="guide-item">
                <div className="guide-icon">
                  <i className="fas fa-list-ol"></i>
                </div>
                <div className="guide-text">
                  <h4>Module Sequencing</h4>
                  <p>Start with module 1 and increment sequentially for logical flow</p>
                </div>
              </div>
              <div className="guide-item">
                <div className="guide-icon">
                  <i className="fas fa-align-left"></i>
                </div>
                <div className="guide-text">
                  <h4>Content Description</h4>
                  <p>Include learning objectives, key concepts, and practical examples</p>
                </div>
              </div>
              <div className="guide-item">
                <div className="guide-icon">
                  <i className="fas fa-external-link-alt"></i>
                </div>
                <div className="guide-text">
                  <h4>Resource Links</h4>
                  <p>Add links to videos, articles, code repositories, or documentation</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddCourseContent;