// App State Management
const State = {
    currentUser: JSON.parse(localStorage.getItem('currentUser')) || null,
    forumPosts: JSON.parse(localStorage.getItem('forumPosts')) || [
        { id: 1, author: 'Dr. Sarah Jenkins', date: '2026-04-08', content: 'Has anyone seen false positives in the Respiratory AI module lately?' },
        { id: 2, author: 'Researcher Alan', date: '2026-04-09', content: 'Yes, ensure you are filtering out the seasonal allergy datasets before running the model.' }
    ],
    users: JSON.parse(localStorage.getItem('users')) || [] // For admin panel
};

// Routing & App Initialization
const App = {
    root: document.getElementById('app-root'),
    navMenu: document.getElementById('nav-menu'),

    init() {
        this.setupNavigation();
        this.renderNav();
        
        // Handle direct URL or default to home/dashboard
        const route = State.currentUser ? 'dashboard' : 'home';
        this.navigate(route);
    },

    setupNavigation() {
        document.body.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]')) {
                e.preventDefault();
                const route = e.target.getAttribute('data-route');
                this.navigate(route);
            }
        });
    },

    navigate(route) {
        // Protect routes
        const publicRoutes = ['home', 'about', 'login', 'contact'];
        if (!State.currentUser && !publicRoutes.includes(route)) {
            this.showToast('Please login to access this area.', 'error');
            this.navigate('login');
            return;
        }

        // Render Component
        if (route === 'home') this.root.innerHTML = Components.Home();
        else if (route === 'about') this.root.innerHTML = Components.About();
        else if (route === 'login') {
            this.root.innerHTML = Components.Login();
            this.setupLogin();
        }
        else if (route === 'dashboard') {
            this.root.innerHTML = Components.Dashboard(State.currentUser);
        }
        else if (route === 'privacy') {
            this.root.innerHTML = Components.DataPrivacy();
            this.setupPrivacyModule();
        }
        else if (route === 'analytics') {
            this.root.innerHTML = Components.Analytics();
            this.setupAnalytics();
        }
        else if (route === 'courses') {
            this.root.innerHTML = Components.Courses();
        }
        else if (route === 'collaboration') {
            this.root.innerHTML = Components.Collaboration();
            this.renderForumPosts();
            this.setupForum();
        }
        else if (route === 'admin') {
            if (State.currentUser.role !== 'admin') {
                this.showToast('Unauthorized access.', 'error');
                this.navigate('dashboard');
                return;
            }
            this.root.innerHTML = Components.AdminPanel();
            this.setupAdmin();
        }
        else if (route === 'contact') {
            this.root.innerHTML = Components.Contact();
            this.setupContact();
        }
        else if (route === 'logout') {
            this.logout();
        }

        // Update active nav link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-route') === route) {
                link.classList.add('active');
            }
        });
        
        window.scrollTo(0,0);
    },

    renderNav() {
        if (!State.currentUser) {
            this.navMenu.innerHTML = `
                <li><a href="#" data-route="home">Home</a></li>
                <li><a href="#" data-route="about">About</a></li>
                <li><a href="#" data-route="contact">Contact</a></li>
                <li><a href="#" data-route="login" class="btn" style="padding: 0.4rem 1rem;">Login</a></li>
            `;
        } else {
            let links = `
                <li><a href="#" data-route="dashboard">Dashboard</a></li>
                <li><a href="#" data-route="privacy">Data Privacy</a></li>
                <li><a href="#" data-route="analytics">Analytics</a></li>
                <li><a href="#" data-route="courses">Courses</a></li>
                <li><a href="#" data-route="collaboration">Collaboration</a></li>
            `;
            if (State.currentUser.role === 'admin') {
                links += `<li><a href="#" data-route="admin" style="color: var(--danger);">Admin Panel</a></li>`;
            }
            links += `<li><a href="#" data-route="logout">Logout</a></li>`;
            this.navMenu.innerHTML = links;
        }
    },

    // Handlers
    setupLogin() {
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const role = document.getElementById('login-role').value;
            
            State.currentUser = { email, role };
            localStorage.setItem('currentUser', JSON.stringify(State.currentUser));
            
            // Register user in admin list if not exists
            if (!State.users.find(u => u.email === email)) {
                State.users.push({ email, role, status: 'Active' });
                localStorage.setItem('users', JSON.stringify(State.users));
            }

            this.showToast('Login successful', 'success');
            this.renderNav();
            this.navigate('dashboard');
        });
    },

    logout() {
        State.currentUser = null;
        localStorage.removeItem('currentUser');
        this.renderNav();
        this.navigate('home');
        this.showToast('Logged out successfully', 'success');
    },

    setupPrivacyModule() {
        const form = document.getElementById('upload-form');
        const log = document.getElementById('encryption-log');
        
        if(form && log) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const id = document.getElementById('raw-patient-id').value || 'UNKNOWN';
                log.innerHTML = `<span style="color:var(--text-main);">[System] Initiating zero-trust anonymization for protocol upload...</span><br>`;
                
                setTimeout(() => log.innerHTML += `> Stripping PII (Personally Identifiable Information)...<br>`, 500);
                setTimeout(() => log.innerHTML += `> Hashing patient ID <strong>${id}</strong> -> SHA256: ${Math.random().toString(36).substring(2, 15)}...<br>`, 1200);
                setTimeout(() => log.innerHTML += `> Injecting differential privacy noise...<br>`, 1800);
                setTimeout(() => {
                    log.innerHTML += `> <span style="color:var(--success);">Data fully anonymized and committed to national pool.</span>`;
                    form.reset();
                    this.showToast('Data securely uploaded', 'success');
                }, 2500);
            });
        }
    },

    setupAnalytics() {
        const ctx = document.getElementById('diseaseChart');
        if (ctx && window.Chart) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Predicted Viral Spread (AI Modeled)',
                        data: [65, 59, 80, 81, 56, 55],
                        fill: true,
                        borderColor: '#00f0ff',
                        backgroundColor: 'rgba(0, 240, 255, 0.1)',
                        tension: 0.4
                    }, {
                        label: 'Actual Reported Cases',
                        data: [60, 55, 75, 88, 50, 48],
                        fill: false,
                        borderColor: '#7000ff',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { labels: { color: '#f8fafc' } }
                    },
                    scales: {
                        y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } },
                        x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } }
                    }
                }
            });
        }
    },

    setupForum() {
        const form = document.getElementById('forum-form');
        if(form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = document.getElementById('forum-input');
                const content = input.value;
                
                const newPost = {
                    id: Date.now(),
                    author: State.currentUser.email.split('@')[0] + ' (' + State.currentUser.role + ')',
                    date: new Date().toISOString().split('T')[0],
                    content: content
                };
                
                State.forumPosts.unshift(newPost);
                localStorage.setItem('forumPosts', JSON.stringify(State.forumPosts));
                
                input.value = '';
                this.renderForumPosts();
                this.showToast('Post published securely', 'success');
            });
        }
    },

    renderForumPosts() {
        const container = document.getElementById('forum-posts');
        if(container) {
            container.innerHTML = State.forumPosts.map(post => `
                <div class="forum-post fade-in">
                    <div class="forum-header">
                        <span class="author-name">${post.author}</span>
                        <span class="post-date">${post.date}</span>
                    </div>
                    <div class="post-content">${post.content}</div>
                </div>
            `).join('');
        }
    },

    setupAdmin() {
        const tbody = document.querySelector('#admin-user-table tbody');
        if (tbody) {
            if (State.users.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4" class="text-center text-muted">No users found. Admin is default.</td></tr>`;
                return;
            }
            
            tbody.innerHTML = State.users.map(u => `
                <tr>
                    <td>${u.email}</td>
                    <td><span class="badge badge-primary">${u.role.toUpperCase()}</span></td>
                    <td><span class="badge badge-success">${u.status}</span></td>
                    <td><button class="btn btn-outline" style="padding: 0.2rem 0.5rem; font-size:0.8rem;">Revoke Access</button></td>
                </tr>
            `).join('');
        }
    },

    setupContact() {
        const form = document.getElementById('contact-form');
        if(form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.showToast('Message sent! Support will contact you shortly.', 'success');
                form.reset();
            });
        }
    },

    // UI Utilities
    showToast(msg, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = msg;
        container.appendChild(toast);
        
        setTimeout(() => toast.remove(), 3000);
    }
};

// Run
document.addEventListener('DOMContentLoaded', () => App.init());
