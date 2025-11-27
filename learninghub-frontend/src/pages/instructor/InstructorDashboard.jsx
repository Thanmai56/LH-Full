import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './InstructorDashboard.css';

const InstructorDashboard = () => {
  const [username, setUsername] = useState('Instructor');
  const [uploadedCourses, setUploadedCourses] = useState([]);
  const [activeSection, setActiveSection] = useState('dashboard');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const { username: storedUsername } = JSON.parse(userData);
      if (storedUsername) {
        setUsername(storedUsername);
        fetchUploadedCourses(storedUsername);
      }
    } else {
      navigate('/');
    }
  }, [navigate]);

  const fetchUploadedCourses = async (username) => {
    try {
      const response = await axios.get(`http://localhost:8083/courses?username=${username}`);
      setUploadedCourses(response.data);
    } catch (error) {
      console.error('Error fetching uploaded courses:', error);
    }
  };

  const handleCourseClick = (courseId) => {
    navigate(`/InsAddCourseContent?courseId=${courseId}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  // Stats calculation
  const totalCourses = uploadedCourses.length;
  const totalDuration = uploadedCourses.reduce((sum, course) => sum + (parseFloat(course.time) || 0), 0);
  const activeStudents = 0; // You can add this data if available

  return (
    <div className="modern-instructor-dashboard">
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
            <button className="logout-btn-modern" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt"></i>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="modern-main-layout">
        {/* Sidebar */}
        <aside className="modern-sidebar">
          <div className="sidebar-content">
            <div className="sidebar-menu">
              <div 
                className={`menu-item-modern ${activeSection === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveSection('dashboard')}
              >
                <i className="fas fa-tachometer-alt"></i>
                <span>Dashboard</span>
              </div>
              <Link to="/InsAddCourse" className="menu-item-modern">
                <i className="fas fa-plus-circle"></i>
                <span>Add Courses</span>
              </Link>
              <Link to="/InsAddCourseContent" className="menu-item-modern">
                <i className="fas fa-book"></i>
                <span>Course Content</span>
              </Link>
              <div className="menu-item-modern">
                <i className="fas fa-chart-line"></i>
                <span>Analytics</span>
              </div>
              <div className="menu-item-modern">
                <i className="fas fa-comments"></i>
                <span>Student Feedback</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="modern-content-area">
          {/* Welcome Banner */}
          <div className="welcome-banner instructor-banner">
            <div className="welcome-content">
              <h1>Welcome back, {username}! 👨‍🏫</h1>
              <p>Manage your courses and track your teaching impact</p>
            </div>
            <div className="welcome-stats">
              <div className="stat-item">
                <div className="stat-icon">
                  <i className="fas fa-book"></i>
                </div>
                <div className="stat-info">
                  <h3>{totalCourses}</h3>
                  <span>Total Courses</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="stat-info">
                  <h3>{totalDuration}h</h3>
                  <span>Content Hours</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-info">
                  <h3>{activeStudents}</h3>
                  <span>Active Students</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <div className="action-grid">
              <Link to="/InsAddCourse" className="action-card">
                <div className="action-icon">
                  <i className="fas fa-plus-circle"></i>
                </div>
                <h3>Create Course</h3>
                <p>Upload new course content</p>
              </Link>
              <Link to="/InsAddCourseContent" className="action-card">
                <div className="action-icon">
                  <i className="fas fa-edit"></i>
                </div>
                <h3>Manage Content</h3>
                <p>Edit existing courses</p>
              </Link>
              <div className="action-card">
                <div className="action-icon">
                  <i className="fas fa-chart-bar"></i>
                </div>
                <h3>View Analytics</h3>
                <p>Track course performance</p>
              </div>
              <div className="action-card">
                <div className="action-icon">
                  <i className="fas fa-download"></i>
                </div>
                <h3>Export Reports</h3>
                <p>Download student data</p>
              </div>
            </div>
          </div>

          {/* Uploaded Courses Section */}
          <div className="courses-section-modern">
            <div className="section-header">
              <h2>Your Courses</h2>
              <span className="course-count">{totalCourses} courses uploaded</span>
            </div>
            
            {uploadedCourses.length > 0 ? (
              <div className="courses-grid-modern">
                {uploadedCourses.map((course) => (
                  <div key={course.courseid} className="course-card-modern instructor-course-card">
                    <div className="course-header-modern">
                      <div className="course-badge">ID: {course.courseid}</div>
                      <div className="course-duration">
                        <i className="fas fa-clock"></i>
                        {course.time}h
                      </div>
                    </div>
                    <div className="course-content-modern">
                      <h3>{course.coursehead || `Course ${course.courseid}`}</h3>
                      <p className="course-description">
                        {course.description || 'No description available'}
                      </p>
                      <div className="course-meta-modern">
                        <span><i className="fas fa-user-tie"></i> {username}</span>
                        <span><i className="fas fa-calendar"></i> Recently updated</span>
                      </div>
                      <button 
                        className="manage-btn-modern"
                        onClick={() => handleCourseClick(course.courseid)}
                      >
                        <i className="fas fa-cog"></i>
                        Manage Content
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state-modern">
                <div className="empty-icon">
                  <i className="fas fa-book-open"></i>
                </div>
                <h3>No Courses Yet</h3>
                <p>Start by creating your first course to share your knowledge</p>
                <Link to="/InsAddCourse" className="btn-primary-modern">
                  <i className="fas fa-plus"></i>
                  Create First Course
                </Link>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="recent-activity instructor-activity">
            <div className="section-header">
              <h2>Recent Activity</h2>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon completed">
                  <i className="fas fa-upload"></i>
                </div>
                <div className="activity-content">
                  <h4>Course Updated</h4>
                  <p>Added new modules to Web Development course</p>
                  <span>2 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon video">
                  <i className="fas fa-eye"></i>
                </div>
                <div className="activity-content">
                  <h4>Course Viewed</h4>
                  <p>15 students accessed your Python course</p>
                  <span>5 hours ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon enrolled">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="activity-content">
                  <h4>New Enrollments</h4>
                  <p>8 new students enrolled in your courses</p>
                  <span>1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InstructorDashboard;