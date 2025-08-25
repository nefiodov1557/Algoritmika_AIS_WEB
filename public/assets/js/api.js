const API_BASE_URL = 'https://localhost:7001/api';

class Api {
    static async login(username, password) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    username: this.sanitizeInput(username), 
                    password 
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Ошибка авторизации');
            }

            const data = await response.json();
            this.setAuthToken(data.token);
            return data;
        } catch (error) {
            console.error('Ошибка при входе:', error);
            throw error;
        }
    }

    static async register(username, password, role = 'user') {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    username: this.sanitizeInput(username), 
                    password,
                    role: this.sanitizeInput(role)
                })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || 'Ошибка регистрации');
            }

            return await response.json();
        } catch (error) {
            console.error('Ошибка при регистрации:', error);
            throw error;
        }
    }

    static setAuthToken(token) {
        localStorage.setItem('token', token);
        localStorage.setItem('tokenTimestamp', Date.now().toString());
    }

    static getAuthToken() {
        const token = localStorage.getItem('token');
        const timestamp = parseInt(localStorage.getItem('tokenTimestamp') || '0');
        
        // Проверяем срок действия токена (3 часа)
        if (token && timestamp && (Date.now() - timestamp < 3 * 60 * 60 * 1000)) {
            return token;
        }
        
        // Если токен истек, удаляем его
        this.removeAuthToken();
        return null;
    }

    static removeAuthToken() {
        localStorage.removeItem('token');
        localStorage.removeItem('tokenTimestamp');
    }

    static isAuthenticated() {
        return !!this.getAuthToken();
    }

    // Защита от XSS
    static sanitizeInput(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Метод для выполнения защищенных запросов
    static async fetchWithAuth(url, options = {}) {
        const token = this.getAuthToken();
        if (!token) {
            window.location.href = '/Autorization/index.html';
            return;
        }

        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    ...options.headers,
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401) {
                this.removeAuthToken();
                window.location.href = '/Autorization/index.html';
                return;
            }

            return response;
        } catch (error) {
            console.error('Ошибка запроса:', error);
            throw error;
        }
    }
} 