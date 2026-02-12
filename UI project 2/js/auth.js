/**
 * Auth Logic for Prodemy
 * Uses localStorage to mock a backend
 */

const AUTH_KEY = 'prodemy_auth_session';
const USERS_KEY = 'prodemy_users';

class AuthService {
    /**
     * Get the currently logged in user
     */
    static getCurrentUser() {
        const session = localStorage.getItem(AUTH_KEY);
        return session ? JSON.parse(session) : null;
    }

    /**
     * Check if a user is authenticated
     */
    static isAuthenticated() {
        return !!this.getCurrentUser();
    }

    /**
     * Sign up a new user
     */
    static signUp(name, email, password) {
        const users = this.getUsers();

        if (users.find(u => u.email === email)) {
            throw new Error('User with this email already exists');
        }

        const newUser = { name, email, password, id: Date.now() };
        users.push(newUser);
        this.saveUsers(users);

        // Auto login after signup
        this.login(email, password);
        return newUser;
    }

    /**
     * Login an existing user
     */
    static login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            throw new Error('Invalid email or password');
        }

        const sessionUser = { ...user };
        delete sessionUser.password; // Don't store password in session

        localStorage.setItem(AUTH_KEY, JSON.stringify(sessionUser));
        return sessionUser;
    }

    /**
     * Logout
     */
    static logout() {
        localStorage.removeItem(AUTH_KEY);
        window.location.href = '/login.html';
    }

    // Helpers
    static getUsers() {
        const users = localStorage.getItem(USERS_KEY);
        return users ? JSON.parse(users) : [];
    }

    static saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
}

// Global protection check
function protectRoute() {
    const publicPages = ['/login.html', '/signup.html'];
    const currentPath = window.location.pathname;

    // Normalize path for comparison
    const isPublic = publicPages.some(page => currentPath.endsWith(page));

    if (!AuthService.isAuthenticated() && !isPublic) {
        window.location.href = '/login.html';
    } else if (AuthService.isAuthenticated() && isPublic) {
        // Redirect to dashboard if trying to access login/signup while logged in
        window.location.href = '/index.html';
    }
}

// Optional: Run protection on load if script is included
if (typeof window !== 'undefined') {
    protectRoute();
}
