import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './InsAddCourse.css';

const AddCourse = () => {
  const [courseId, setCourseId] = useState('');
  const [username, setUsername] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [time, setTime] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const { username: storedUsername } = JSON.parse(storedUser);
      setUsername(storedUsername || '');
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setMessageType('');

    try {
      const payload = {
        username,
        courseId: courseId,
        title,
        description,
        time: parseInt(time),
      };

      const response = await axios.post('http://localhost:8083/courses', payload);
      console.log(response.data);
      setMessage('Course added successfully!');
      setMessageType('success');
      setCourseId('');
      setTitle('');
      setDescription('');
      setTime(0);
    } catch (error) {
      console.error('Error adding course:', error);
      setMessage('Failed to add course. Please try again.');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modern-add-course">
      {/* Modern Navigation */}
      <nav className="modern-instructor-nav">
        <div className="nav-content">
          <div className="logo-section">
            <i className="fas fa-chalkboard-teacher"></i>
            <span className="logo-text">Instructor Portal</span>
          </div>
          <div className="nav-controls">
            <div className="user-profile">
              <img 
                src={`https://ui-avatars.com/api/?name=${username}&background=8B5CF6&color=fff`} 
                alt="Profile" 
                className="user-avatar"
              />
              <span className="user-name">Welcome, {username}</span>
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
              <div className="menu-item-modern active">
                <i className="fas fa-plus-circle"></i>
                <span>Add Courses</span>
              </div>
              <Link to="/InsAddCourseContent" className="menu-item-modern">
                <i className="fas fa-book"></i>
                <span>Course Content</span>
              </Link>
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
              <h1>Create New Course</h1>
              <p>Design and publish your course to share knowledge with students</p>
            </div>
            <div className="header-icon">
              <i className="fas fa-plus-circle"></i>
            </div>
          </div>

          {message && (
            <div className={`message-banner ${messageType}-message`}>
              <i className={`fas ${messageType === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
              <span>{message}</span>
            </div>
          )}

          <div className="form-card-modern">
            <form onSubmit={handleSubmit} className="course-form-modern">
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
                    placeholder="e.g., WEB101, DS202"
                    className="form-input"
                    required
                  />
                  <span className="form-help">Unique identifier for your course</span>
                </div>

                <div className="form-group-modern">
                  <label htmlFor="username" className="form-label">
                    Instructor
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    readOnly
                    className="form-input readonly"
                  />
                  <span className="form-help">Your instructor username</span>
                </div>

                <div className="form-group-modern full-width">
                  <label htmlFor="title" className="form-label required">
                    Course Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter an engaging course title"
                    className="form-input"
                    required
                  />
                  <span className="form-help">Make it descriptive and appealing to students</span>
                </div>

                <div className="form-group-modern full-width">
                  <label htmlFor="description" className="form-label required">
                    Course Description
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what students will learn, prerequisites, and course outcomes..."
                    className="form-textarea"
                    rows="4"
                    required
                  />
                  <span className="form-help">Detailed description helps students understand course content</span>
                </div>

                <div className="form-group-modern">
                  <label htmlFor="time" className="form-label required">
                    Duration (hours)
                  </label>
                  <div className="input-with-icon">
                    <i className="fas fa-clock"></i>
                    <input
                      type="number"
                      id="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      placeholder="Estimated completion time"
                      className="form-input"
                      min="0"
                      step="1"
                      required
                    />
                  </div>
                  <span className="form-help">Total estimated learning hours</span>
                </div>
              </div>

              <div className="form-actions-modern">
                <button 
                  type="button" 
                  className="btn-secondary-modern"
                  onClick={() => window.history.back()}
                >
                  <i className="fas fa-times"></i>
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn-primary-modern"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Creating Course...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-plus"></i>
                      Create Course
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Quick Tips */}
          <div className="tips-card-modern">
            <div className="tips-header">
              <i className="fas fa-lightbulb"></i>
              <h3>Course Creation Tips</h3>
            </div>
            <div className="tips-content">
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <span>Use clear, descriptive titles that reflect course content</span>
              </div>
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <span>Provide detailed descriptions with learning outcomes</span>
              </div>
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <span>Estimate realistic completion times for students</span>
              </div>
              <div className="tip-item">
                <i className="fas fa-check-circle"></i>
                <span>Use consistent naming for course IDs</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddCourse;