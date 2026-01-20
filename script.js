let currentUser = null;

const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');
const navLinks = document.querySelectorAll('.nav-link');

const displayUsername = document.getElementById('displayUsername');
const profileUsername = document.getElementById('profileUsername');
const memberSince = document.getElementById('memberSince');
const lastLogin = document.getElementById('lastLogin');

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
    
    currentUser = {
        username: username,
        loginTime: new Date().toLocaleString(),
        memberSince: 'January 2024'
    };
    
    displayUsername.textContent = currentUser.username;
    profileUsername.textContent = currentUser.username;
    memberSince.textContent = currentUser.memberSince;
    lastLogin.textContent = currentUser.loginTime;
    
    showPage('dashboardPage');
    showContent('dashboardContent');
    updateNavigation('dashboard');
    
    return true;
}

function logout() {
    const confirmLogout = confirm('Are you sure you want to logout?');
    
    if (confirmLogout) {
        currentUser = null;
        showPage('loginPage');
        loginForm.reset();
        
        displayUsername.textContent = '';
        profileUsername.textContent = '';
    }
}

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    login(username, password);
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

window.addEventListener('load', () => {
    showPage('loginPage');
});