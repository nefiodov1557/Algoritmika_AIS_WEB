document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('.auth-form');
    const passwordInput = document.querySelector('input[type="password"]');
    const toggleIcon = document.querySelector('.toggle-password');
    const capsWarning = document.querySelector('.capslock-warning');
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    loginForm.appendChild(errorMessage);

    // Проверка авторизации
    if (Api.isAuthenticated()) {
        window.location.href = '../Menu/MainMenu/index.html';
        return;
    }

    // Toggle password visibility
    toggleIcon.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        toggleIcon.textContent = type === 'password' ? 'visibility_off' : 'visibility';
    });

    // Caps Lock detection
    document.addEventListener('keyup', (e) => {
        if (e.getModifierState('CapsLock')) {
            capsWarning.classList.add('visible');
        } else {
            capsWarning.classList.remove('visible');
        }
    });

    // Handle form submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = loginForm.querySelector('input[type="text"]').value;
        const password = passwordInput.value;

        try {
            await Api.login(username, password);
            window.location.href = '../Menu/MainMenu/index.html';
        } catch (error) {
            errorMessage.textContent = error.message;
            errorMessage.style.display = 'block';
        }
    });
});