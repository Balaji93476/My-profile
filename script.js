let currentUser = null;

const loginPage = document.getElementById('loginPage');
const signupPage = document.getElementById('signupPage');
const dashboardPage = document.getElementById('dashboardPage');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const logoutBtn = document.getElementById('logoutBtn');
const navLinks = document.querySelectorAll('.nav-link');

const displayUsername = document.getElementById('displayUsername');
const profileUsername = document.getElementById('profileUsername');
const memberSince = document.getElementById('memberSince');
const lastLogin = document.getElementById('lastLogin');

// Local Storage Helper Functions
function saveUser(username, email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || {};
    users[username] = {
        username: username,
        email: email,
        password: password,
        memberSince: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        createdAt: new Date().toLocaleString()
    };
    localStorage.setItem('users', JSON.stringify(users));
}

function getUserByUsername(username) {
    const users = JSON.parse(localStorage.getItem('users')) || {};
    return users[username] || null;
}

function loadCurrentUser() {
    const savedUsername = localStorage.getItem('currentUser');
    if (savedUsername) {
        const user = getUserByUsername(savedUsername);
        if (user) {
            currentUser = {
                username: user.username,
                email: user.email,
                loginTime: new Date().toLocaleString(),
                memberSince: user.memberSince
            };
            return true;
        }
    }
    return false;
}

function saveCurrentUserSession(username) {
    localStorage.setItem('currentUser', username);
}

function clearCurrentUserSession() {
    localStorage.removeItem('currentUser');
}

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

function showContent(contentId) {
    const contentSections = document.querySelectorAll('.content-section');
    contentSections.forEach(section => section.classList.remove('active'));
    
    const targetContent = document.getElementById(contentId);
    if (targetContent) {
        targetContent.classList.add('active');
    }
}

function updateNavigation(activePage) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === activePage) {
            link.classList.add('active');
        }
    });
}

function login(username, password) {
    if (username.trim() === '' || password.trim() === '') {
        alert('Please enter both username and password');
        return false;
    }
    
    const user = getUserByUsername(username);
    if (!user) {
        alert('User not found. Please sign up first.');
        return false;
    }
    
    if (user.password !== password) {
        alert('Invalid password');
        return false;
    }
    
    currentUser = {
        username: user.username,
        email: user.email,
        loginTime: new Date().toLocaleString(),
        memberSince: user.memberSince
    };
    
    saveCurrentUserSession(username);
    
    displayUsername.textContent = currentUser.username;
    profileUsername.textContent = currentUser.username;
    memberSince.textContent = currentUser.memberSince;
    lastLogin.textContent = currentUser.loginTime;
    
    showPage('dashboardPage');
    showContent('dashboardContent');
    updateNavigation('dashboard');
    
    return true;
}

function signup(username, email, password, confirmPassword) {
    // Validation
    if (username.trim() === '' || email.trim() === '' || password.trim() === '' || confirmPassword.trim() === '') {
        alert('Please fill in all fields');
        return false;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return false;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return false;
    }
    
    if (getUserByUsername(username)) {
        alert('Username already exists');
        return false;
    }
    
    // Save user to localStorage
    saveUser(username, email, password);
    
    // Auto-login after successful signup
    return login(username, password);
}

function logout() {
    const confirmLogout = confirm('Are you sure you want to logout?');
    
    if (confirmLogout) {
        currentUser = null;
        clearCurrentUserSession();
        showPage('loginPage');
        loginForm.reset();
        signupForm.reset();
        
        displayUsername.textContent = '';
        profileUsername.textContent = '';
    }
}

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    login(username, password);
    loginForm.reset();
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    if (signup(username, email, password, confirmPassword)) {
        signupForm.reset();
    }
});

// Toggle between login and signup pages
document.getElementById('switchToSignUp').addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.reset();
    showPage('signupPage');
});

document.getElementById('switchToLogin').addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.reset();
    showPage('loginPage');
});

logoutBtn.addEventListener('click', logout);

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const page = link.dataset.page;
        const contentId = page + 'Content';
        
        showContent(contentId);
        updateNavigation(page);
    });
});

// Handle dashboard card clicks
const cards = document.querySelectorAll('.card[data-card]');
cards.forEach(card => {
    card.addEventListener('click', (e) => {
        const cardType = card.dataset.card;
        const contentId = cardType + 'Content';
        
        showContent(contentId);
        updateNavigation(null);
    });
});

// Handle back-to-dashboard links
const backLinks = document.querySelectorAll('.back-link');
backLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const page = link.dataset.page;
        const contentId = page + 'Content';
        
        showContent(contentId);
        updateNavigation(page);
    });
});

window.addEventListener('load', () => {
    // Check if user is already logged in via localStorage
    if (loadCurrentUser()) {
        displayUsername.textContent = currentUser.username;
        profileUsername.textContent = currentUser.username;
        memberSince.textContent = currentUser.memberSince;
        lastLogin.textContent = currentUser.loginTime;
        
        showPage('dashboardPage');
        showContent('dashboardContent');
        updateNavigation('dashboard');
    } else {
        showPage('loginPage');
    }
});