
// Global variables
let isAdmin = false;

// Show login modal
function showLogin() {
    document.getElementById('login-modal').classList.add('active');
}

// Show registration modal
function showRegistration() {
    closeModal('login-modal');
    document.getElementById('registration-modal').classList.add('active');
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Switch login tab
function switchLoginTab(tab) {
    const userTab = document.getElementById('user-login-tab');
    const adminTab = document.getElementById('admin-login-tab');
    const userForm = document.getElementById('user-login-form');
    const adminForm = document.getElementById('admin-login-form');

    if (tab === 'user') {
        userTab.classList.add('text-green-600', 'border-b-2', 'border-green-600');
        userTab.classList.remove('text-gray-600');
        adminTab.classList.remove('text-green-600', 'border-b-2', 'border-green-600');
        adminTab.classList.add('text-gray-600');
        userForm.classList.remove('hidden');
        adminForm.classList.add('hidden');
    } else {
        adminTab.classList.add('text-green-600', 'border-b-2', 'border-green-600');
        adminTab.classList.remove('text-gray-600');
        userTab.classList.remove('text-green-600', 'border-b-2', 'border-green-600');
        userTab.classList.add('text-gray-600');
        adminForm.classList.remove('hidden');
        userForm.classList.add('hidden');
    }
}

// Handle user login
function handleUserLogin(event) {
    event.preventDefault();
    // In a real app, this would authenticate with a server
    showNotification('Login successful!', 'success');
    closeModal('login-modal');
    // Update UI to show logged in state
    window.location.href = 'dashboard.html'; // Redirect to dashboard
}

// Handle admin login
function handleAdminLogin(event) {
    event.preventDefault();
    // In a real app, this would authenticate with a server
    showNotification('Admin login successful!', 'success');
    closeModal('login-modal');
    isAdmin = true;
    window.location.href = 'admin-dashboard.html'; // Redirect to admin dashboard
}

// Handle registration
function handleRegistration(event) {
    event.preventDefault();
    // In a real app, this would register the user with a server
    showNotification('Registration successful! Please login.', 'success');
    closeModal('registration-modal');
    showLogin();
}

// Show notification function
function showNotification(message, type) {
    const notificationContainer = document.getElementById('notification-container');

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;

    let icon;
    switch (type) {
        case 'success':
            icon = 'fa-check-circle';
            break;
        case 'error':
            icon = 'fa-exclamation-circle';
            break;
        case 'info':
            icon = 'fa-info-circle';
            break;
    }

    notification.innerHTML = `
                <i class="fas ${icon} mr-3"></i>
                <span>${message}</span>
            `;

    notificationContainer.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function () {
    // Set up form submissions
    document.getElementById('user-login-form').addEventListener('submit', handleUserLogin);
    document.getElementById('admin-login-form').addEventListener('submit', handleAdminLogin);
    document.getElementById('registration-form').addEventListener('submit', handleRegistration);
});
