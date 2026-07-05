// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Simple interaction
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
    });
});

// Alert khi click Sign Up
document.querySelector('.signup').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Chức năng đăng ký đang được phát triển!');
});

// Mobile menu (có thể mở rộng sau)
console.log('%cWebsite Reanty đã sẵn sàng!', 'color: #e74c3c; font-size: 16px;');