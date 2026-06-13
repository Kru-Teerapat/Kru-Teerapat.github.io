// script.js - Core Javascript for Interactive Learning Website

// --- Gamification System ---
// Initial State
let userData = {
    xp: 0,
    level: 1,
    badges: [],
    completedLessons: []
};

// Calculate level based on XP (e.g., 100 XP per level)
const XP_PER_LEVEL = 100;

function loadUserData() {
    const stored = localStorage.getItem('cs_grade6_userdata');
    if (stored) {
        userData = JSON.parse(stored);
    }
    updateUI();
}

function saveUserData() {
    localStorage.setItem('cs_grade6_userdata', JSON.stringify(userData));
    updateUI();
}

function addXP(amount) {
    userData.xp += amount;
    
    // Check level up
    const newLevel = Math.floor(userData.xp / XP_PER_LEVEL) + 1;
    if (newLevel > userData.level) {
        userData.level = newLevel;
        showLevelUpNotification(userData.level);
    }
    
    saveUserData();
}

function updateUI() {
    // Update Header Status
    const xpDisplay = document.getElementById('user-xp-display');
    const levelDisplay = document.getElementById('user-level-display');
    const progressBar = document.getElementById('xp-progress-bar');
    
    if (xpDisplay) xpDisplay.innerText = `${userData.xp} XP`;
    if (levelDisplay) levelDisplay.innerText = `Lvl ${userData.level}`;
    
    if (progressBar) {
        const xpInCurrentLevel = userData.xp % XP_PER_LEVEL;
        const progressPercent = (xpInCurrentLevel / XP_PER_LEVEL) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }
}

function showLevelUpNotification(level) {
    // A simple alert for now. Could be a nice custom modal later.
    alert(`ยินดีด้วย! คุณเลื่อนเป็นเลเวล ${level} แล้ว! 🚀`);
}

// --- Navbar Scroll Effect ---
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            // Simple toggle for now
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(255,255,255,0.95)';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        });
    }
});
