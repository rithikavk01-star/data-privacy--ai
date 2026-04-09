const Components = {
    Home: () => `
        <section class="hero fade-in">
            <div class="hero-content">
                <h1>National Healthcare<br>Learning Platform</h1>
                <p>Advancing medical innovation without compromising patient confidentiality. Secure data sharing and collaborative learning powered by Ethical AI.</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <a href="#" data-route="login" class="btn">Get Started</a>
                    <a href="#" data-route="about" class="btn btn-outline">Learn More</a>
                </div>
            </div>
        </section>
        <section class="container page-section fade-in">
            <div class="grid-3">
                <div class="card">
                    <div class="card-icon">🔒</div>
                    <h3>Secure Sharing</h3>
                    <p>Nationwide data pooling with absolute zero-trust encryption.</p>
                </div>
                <div class="card">
                    <div class="card-icon">🧠</div>
                    <h3>AI Analytics</h3>
                    <p>Predictive disease modeling based on anonymized health records.</p>
                </div>
                <div class="card">
                    <div class="card-icon">🎓</div>
                    <h3>Collaborative Learning</h3>
                    <p>Training modules and case studies for health professionals.</p>
                </div>
            </div>
        </section>
    `,

    About: () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>Our Mission & Vision</h2>
            </div>
            <div class="card" style="margin-bottom: 2rem;">
                <h3>The Learning Healthcare System</h3>
                <p>A Learning Healthcare System (LHS) is an environment where science, informatics, incentives, and culture are aligned for continuous improvement and innovation. Our platform integrates research into routine practice seamlessly.</p>
            </div>
            <div class="card">
                <h3>The Imperative of Data Privacy</h3>
                <p>Healthcare data is the most sensitive information a person generates. In order to fuel ethical AI and continuous learning, data must be democratized without compromising individual confidentiality. We employ state-of-the-art anonymization and encryption protocols to ensure that researchers and doctors can learn from the data, but never identify the patient behind it.</p>
            </div>
        </div>
    `,

    Login: () => `
        <div class="auth-container fade-in">
            <div class="auth-card card">
                <h2>Platform Login</h2>
                <form id="login-form">
                    <div class="form-group" style="text-align: left;">
                        <label>Select Your Role</label>
                        <select id="login-role" class="form-control">
                            <option value="doctor">Doctor / Physician</option>
                            <option value="student">Medical Student</option>
                            <option value="researcher">Researcher</option>
                            <option value="admin">System Admin</option>
                        </select>
                    </div>
                    <div class="form-group" style="text-align: left;">
                        <label>Email Address</label>
                        <input type="email" id="login-email" class="form-control" value="demo@health.gov" required>
                    </div>
                    <div class="form-group" style="text-align: left;">
                        <label>Password</label>
                        <input type="password" id="login-password" class="form-control" value="password123" required>
                    </div>
                    <button type="submit" class="btn" style="width: 100%; margin-top: 1rem;">Authenticate</button>
                    <p style="margin-top: 1rem; font-size: 0.85rem; color: var(--text-muted);">Simulation: Any password works. Use demo@health.gov.</p>
                </form>
            </div>
        </div>
    `,

    Dashboard: (user) => {
        let roleContent = '';
        if (user.role === 'admin') {
            roleContent = `
                <div class="grid-3">
                    <div class="card text-center">
                        <h2>1,492</h2>
                        <p class="text-muted">Active Users</p>
                    </div>
                    <div class="card text-center">
                        <h2 class="text-success">System Nominal</h2>
                        <p class="text-muted">Security Status</p>
                    </div>
                    <div class="card text-center">
                        <h2>8.4 TB</h2>
                        <p class="text-muted">Encrypted Data Processed</p>
                    </div>
                </div>
            `;
        } else if (user.role === 'doctor') {
            roleContent = `
                <div class="card" style="margin-bottom: 2rem;">
                    <h3>Recent Patient Data Uploads</h3>
                    <table class="data-table">
                        <thead><tr><th>ID</th><th>Date</th><th>Anonymization Status</th></tr></thead>
                        <tbody>
                            <tr><td>PT-8942</td><td>Today</td><td><span class="badge badge-success">Completed</span></td></tr>
                            <tr><td>PT-8943</td><td>Yesterday</td><td><span class="badge badge-success">Completed</span></td></tr>
                        </tbody>
                    </table>
                </div>
            `;
        } else if (user.role === 'student' || user.role === 'researcher') {
            roleContent = `
                <div class="card">
                    <h3>Your Active Training Modules</h3>
                    <div class="course-list" style="margin-top: 1rem;">
                        <div class="course-item">
                            <div class="course-info">
                                <h4>Ethical AI in Diagnostics</h4>
                                <div class="progress-bar"><div class="progress-fill" style="width: 60%;"></div></div>
                            </div>
                            <a href="#" data-route="courses" class="btn btn-outline" style="padding: 0.4rem 1rem;">Continue</a>
                        </div>
                    </div>
                </div>
            `;
        }

        return `
            <div class="container page-section fade-in">
                <div class="dashboard-header">
                    <div>
                        <h2>Welcome, ${user.email.split('@')[0]}</h2>
                        <p class="text-muted">Last login: ${new Date().toLocaleDateString()}</p>
                    </div>
                    <div class="dash-user-info">
                        Role: <span>${user.role}</span>
                    </div>
                </div>
                ${roleContent}
            </div>
        `;
    },

    DataPrivacy: () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>Data Privacy Module</h2>
                <p>Upload and anonymize records before platform integration.</p>
            </div>
            
            <div class="grid-3" style="grid-template-columns: 1fr 1fr;">
                <div class="card">
                    <h3>Secure Upload Gateway</h3>
                    <form id="upload-form" style="margin-top: 1rem;">
                        <div class="form-group">
                            <label>Patient ID (Raw)</label>
                            <input type="text" id="raw-patient-id" class="form-control" placeholder="e.g. JSMITH-1985">
                        </div>
                        <div class="form-group">
                            <label>Diagnosis Notes</label>
                            <textarea id="raw-diagnosis" class="form-control" placeholder="Enter clinical notes..."></textarea>
                        </div>
                        <button type="submit" class="btn">Anonymize & Encrypt</button>
                    </form>
                </div>
                
                <div class="card">
                    <h3>Processing Log</h3>
                    <div id="encryption-log" class="encryption-sim">Awaiting data input...</div>
                </div>
            </div>
        </div>
    `,

    Analytics: () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>National Health Analytics</h2>
            </div>
            <div class="card" style="margin-bottom: 2rem;">
                <h3>Disease Pattern Surveillance (Simulated)</h3>
                <div style="height: 400px; width: 100%; position: relative;">
                    <canvas id="diseaseChart"></canvas>
                </div>
            </div>
            <div class="grid-3">
                <div class="card">
                    <h3>AI Insight #1</h3>
                    <p>Algorithm detects a 14% anomalous rise in respiratory symptoms in Region 4 over the last 72 hours.</p>
                </div>
                <div class="card">
                    <h3>AI Insight #2</h3>
                    <p>Efficacy of Treatment Protocol B is showing 22% higher success rates across demographically diverse sets.</p>
                </div>
            </div>
        </div>
    `,

    Courses: () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>Training & Certification</h2>
            </div>
            <div class="course-list">
                <div class="course-item">
                    <div class="course-info">
                        <h4>Data Privacy Regulations in Healthcare (HIPAA / GDPR)</h4>
                        <div class="course-meta">
                            <span>Module 1 of 4</span>
                            <span>Est: 2 hours</span>
                        </div>
                        <div class="progress-bar"><div class="progress-fill" style="width: 100%;"></div></div>
                    </div>
                    <span class="badge badge-success">Completed</span>
                </div>
                <div class="course-item">
                    <div class="course-info">
                        <h4>Ethical Implementation of Predictive AI</h4>
                        <div class="course-meta">
                            <span>Module 2 of 4</span>
                            <span>Est: 3.5 hours</span>
                        </div>
                        <div class="progress-bar"><div class="progress-fill" style="width: 45%;"></div></div>
                    </div>
                    <button class="btn btn-outline">Resume Module</button>
                </div>
                <div class="course-item">
                    <div class="course-info">
                        <h4>Zero-Trust Architecture Basics</h4>
                        <div class="course-meta">
                            <span>Module 3 of 4</span>
                            <span>Est: 1.5 hours</span>
                        </div>
                        <div class="progress-bar"><div class="progress-fill" style="width: 0%;"></div></div>
                    </div>
                    <button class="btn btn-outline">Start Module</button>
                </div>
            </div>
        </div>
    `,

    Collaboration: () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>Clinical Collaboration Hub</h2>
                <p>Secure discussion forums for verified professionals.</p>
            </div>
            <div class="card" style="margin-bottom: 2rem;">
                <form id="forum-form" style="display: flex; gap: 1rem;">
                    <input type="text" id="forum-input" class="form-control" placeholder="Share a clinical insight or question..." required>
                    <button type="submit" class="btn">Post</button>
                </form>
            </div>
            <div id="forum-posts">
                <!-- Posts injected here -->
            </div>
        </div>
    `,

    AdminPanel: () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2 style="color: var(--danger);">System Administration</h2>
            </div>
            <div class="card">
                <h3>Active Platform Users</h3>
                <table class="data-table" id="admin-user-table">
                    <thead>
                        <tr>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Generated via JS -->
                    </tbody>
                </table>
            </div>
        </div>
    `,

    Contact: () => `
        <div class="container page-section fade-in">
            <div class="section-title">
                <h2>Contact Support</h2>
            </div>
            <div class="auth-card card" style="margin: 0 auto;">
                <form id="contact-form">
                    <div class="form-group" style="text-align: left;">
                        <label>Your Name</label>
                        <input type="text" id="contact-name" class="form-control" required>
                    </div>
                    <div class="form-group" style="text-align: left;">
                        <label>Issue Type</label>
                        <select class="form-control">
                            <option>Technical Support</option>
                            <option>Data Request</option>
                            <option>Account Access</option>
                        </select>
                    </div>
                    <div class="form-group" style="text-align: left;">
                        <label>Message</label>
                        <textarea id="contact-message" class="form-control" required></textarea>
                    </div>
                    <button type="submit" class="btn" style="width: 100%;">Submit Request</button>
                </form>
            </div>
        </div>
    `
};
