import { useNavigate } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/login');
    };

    return (
        <div className="landing-page">
            {/* Hero Section with Background */}
            <section className="hero">
                <nav className="navbar">
                    <div className="nav-container">
                        <div className="logo">
                            <i className="fas fa-graduation-cap"></i>
                            Learning Hub
                        </div>
                        <div className="nav-links">
                            <a href="#courses">Courses</a>
                            <a href="#about">About</a>
                            <a href="#contact">Contact</a>
                            <button className="nav-login-btn" onClick={() => navigate('/login')}>
                                <b>Login</b>
                            </button>
                        </div>
                    </div>
                </nav>

                <div className="hero-container">
                    <div className="hero-content">
                        <h1>Unlock Your <span className="highlight">Potential</span> With Learning Hub</h1>
                        <p>Join thousands of students mastering in-demand skills with our expert-led courses. Start your learning journey today!</p>
                        <div className="hero-buttons">
                            <button className="primary-btn" onClick={handleGetStarted}>
                                Get Started Free
                            </button>
                            <button className="secondary-btn">
                                <i className="fas fa-play"></i>
                                Watch Demo
                            </button>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <h3>10K+</h3>
                                <p>Students Enrolled</p>
                            </div>
                            <div className="stat">
                                <h3>50+</h3>
                                <p>Expert Instructors</p>
                            </div>
                            <div className="stat">
                                <h3>100+</h3>
                                <p>Courses Available</p>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img 
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
                            alt="Students Learning Together" 
                        />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features" id="about">
                <div className="container">
                    <h2>Why Choose <span className="highlight">Learning Hub</span>?</h2>
                    <p className="section-subtitle">We provide the best learning experience with industry-relevant curriculum</p>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-user-tie"></i>
                            </div>
                            <h3>Expert Instructors</h3>
                            <p>Learn from industry professionals with years of real-world experience</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-clock"></i>
                            </div>
                            <h3>Flexible Learning</h3>
                            <p>Study at your own pace with lifetime access to all course materials</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-certificate"></i>
                            </div>
                            <h3>Certificates</h3>
                            <p>Earn recognized certificates to boost your career prospects</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <i className="fas fa-hands-helping"></i>
                            </div>
                            <h3>1:1 Mentorship</h3>
                            <p>Get personalized guidance from experts throughout your journey</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Courses Section */}
            <section className="courses" id="courses">
                <div className="container">
                    <h2>Popular <span className="highlight">Courses</span></h2>
                    <p className="section-subtitle">Explore our most sought-after courses designed for career growth</p>
                    <div className="course-grid">
                        <div className="course-card">
                            <div className="course-image">
                                <img
                                    src="/fullstack.jpg"
                                    alt="Full Stack Application Development"
                                    onError={(e) => {
                                        e.target.src = 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
                                    }}
                                />
                                <div className="course-tag">Bestseller</div>
                            </div>
                            <div className="course-content">
                                <h3>Full Stack Development</h3>
                                <p>Master modern web technologies including React, Node.js, and MongoDB</p>
                                <div className="course-meta">
                                    <span><i className="fas fa-clock"></i> 120 hours</span>
                                    <span><i className="fas fa-star"></i> 4.9</span>
                                </div>
                                <button className="enroll-btn" onClick={handleGetStarted}>Enroll Now</button>
                            </div>
                        </div>

                        <div className="course-card">
                            <div className="course-image">
                                <img
                                    src="/security.jpg"
                                    alt="Network Protocols and Security"
                                    onError={(e) => {
                                        e.target.src = 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
                                    }}
                                />
                                <div className="course-tag">Hot</div>
                            </div>
                            <div className="course-content">
                                <h3>Network Protocols & Security</h3>
                                <p>Learn cybersecurity fundamentals and protect systems from threats</p>
                                <div className="course-meta">
                                    <span><i className="fas fa-clock"></i> 80 hours</span>
                                    <span><i className="fas fa-star"></i> 4.8</span>
                                </div>
                                <button className="enroll-btn" onClick={handleGetStarted}>Enroll Now</button>
                            </div>
                        </div>

                        <div className="course-card">
                            <div className="course-image">
                                <img
                                    src="/dbms.jpg"
                                    alt="Database Management Systems"
                                    onError={(e) => {
                                        e.target.src = 'https://images.pexels.com/photos/17489150/pexels-photo-17489150/free-photo-of-light-on-computer-hardware.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
                                    }}
                                />
                            </div>
                            <div className="course-content">
                                <h3>Database Management Systems</h3>
                                <p>Master SQL and NoSQL databases with hands-on projects</p>
                                <div className="course-meta">
                                    <span><i className="fas fa-clock"></i> 60 hours</span>
                                    <span><i className="fas fa-star"></i> 4.7</span>
                                </div>
                                <button className="enroll-btn" onClick={handleGetStarted}>Enroll Now</button>
                            </div>
                        </div>

                        <div className="course-card">
                            <div className="course-image">
                                <img
                                    src="/os.jpg"
                                    alt="Operating Systems"
                                    onError={(e) => {
                                        e.target.src = 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
                                    }}
                                />
                            </div>
                            <div className="course-content">
                                <h3>Operating Systems</h3>
                                <p>Understanding OS fundamentals and system architecture</p>
                                <div className="course-meta">
                                    <span><i className="fas fa-clock"></i> 70 hours</span>
                                    <span><i className="fas fa-star"></i> 4.6</span>
                                </div>
                                <button className="enroll-btn" onClick={handleGetStarted}>Enroll Now</button>
                            </div>
                        </div>

                        <div className="course-card">
                            <div className="course-image">
                                <img
                                    src="/aiml.jpg"
                                    alt="AI and Machine Learning"
                                    onError={(e) => {
                                        e.target.src = 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
                                    }}
                                />
                                <div className="course-tag">Trending</div>
                            </div>
                            <div className="course-content">
                                <h3>AI & Machine Learning</h3>
                                <p>Explore ML algorithms & AI concepts with Python</p>
                                <div className="course-meta">
                                    <span><i className="fas fa-clock"></i> 100 hours</span>
                                    <span><i className="fas fa-star"></i> 4.9</span>
                                </div>
                                <button className="enroll-btn" onClick={handleGetStarted}>Enroll Now</button>
                            </div>
                        </div>

                        <div className="course-card">
                            <div className="course-image">
                                <img
                                    src="/dsa.jpg"
                                    alt="Data Structures and Algorithms"
                                    onError={(e) => {
                                        e.target.src = 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
                                    }}
                                />
                                <div className="course-tag">Essential</div>
                            </div>
                            <div className="course-content">
                                <h3>Data Structures & Algorithms</h3>
                                <p>Master DSA concepts for coding interviews</p>
                                <div className="course-meta">
                                    <span><i className="fas fa-clock"></i> 90 hours</span>
                                    <span><i className="fas fa-star"></i> 4.8</span>
                                </div>
                                <button className="enroll-btn" onClick={handleGetStarted}>Enroll Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Your Learning Journey?</h2>
                        <p>Join thousands of students who have transformed their careers with Learning Hub</p>
                        <button className="cta-btn" onClick={handleGetStarted}>
                            Start Learning Today
                            <i className="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer" id="contact">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-section">
                            <div className="logo">
                                <i className="fas fa-graduation-cap"></i>
                                Learning Hub
                            </div>
                            <p>Empowering learners worldwide with quality education and industry-relevant skills.</p>
                            <div className="social-links">
                                <a href="#"><i className="fab fa-facebook"></i></a>
                                <a href="#"><i className="fab fa-twitter"></i></a>
                                <a href="#"><i className="fab fa-linkedin"></i></a>
                                <a href="#"><i className="fab fa-instagram"></i></a>
                                <a href="#"><i className="fab fa-youtube"></i></a>
                            </div>
                        </div>
                        <div className="footer-section">
                            <h4>Quick Links</h4>
                            <a href="#courses">Courses</a>
                            <a href="#about">About Us</a>
                            <a href="#contact">Contact</a>
                            <a href="#">Careers</a>
                            <a href="#">Blog</a>
                        </div>
                        <div className="footer-section">
                            <h4>Support</h4>
                            <a href="#">Help Center</a>
                            <a href="#">FAQs</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Privacy Policy</a>
                        </div>
                        <div className="footer-section">
                            <h4>Contact Info</h4>
                            <p><i className="fas fa-envelope"></i> learninghubfsad@gmail.com</p>
                            <p><i className="fas fa-phone"></i> (+91) 9491578736</p>
                            <p><i className="fas fa-map-marker-alt"></i> Hyderabad, India</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2025 Learning Hub. All rights reserved. | Designed with <i className="fas fa-heart"></i> for learners</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;