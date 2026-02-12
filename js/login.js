// FIFA Project - Login Page JavaScript

// ==================== Background Video Sound Toggle ====================
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('bg-video');
    const soundBtn = document.getElementById('sound-btn');

    // Toggle sound button functionality
    if (soundBtn && video) {
        soundBtn.addEventListener('click', () => {
            if (video.muted) {
                video.muted = false;
                soundBtn.textContent = '🔊';
            } else {
                video.muted = true;
                soundBtn.textContent = '🔇';
            }
        });
    }

    // ==================== Password Toggle Visibility ====================
    const passShowBtn = document.getElementById('pass-show');
    const passwordInput = document.getElementById('Password');

    if (passShowBtn && passwordInput) {
        passShowBtn.addEventListener('click', () => {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                passShowBtn.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                passShowBtn.textContent = '👁️';
            }
        });
    }
});
