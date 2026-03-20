// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Элементы модального окна
    const modal = document.getElementById('modal');
    const downloadBtn = document.getElementById('downloadBtn');
    const playBtn = document.getElementById('playBtn');
    const closeBtn = document.querySelector('.close');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');

    // Функция открытия модального окна с разным контентом
    function openModal(action) {
        if (action === 'download') {
            modalTitle.textContent = '🚀 START DOWNLOAD';
            modalText.innerHTML = 'Your download will begin shortly!<br><br>GGAME ZONE offers lightning-fast speeds and the lowest prices on all your favorite titles.';
            // Имитация начала загрузки
            setTimeout(() => {
                if (modal.style.display === 'flex') {
                    modalText.innerHTML = 'Download started! Check your folder.<br>⚡ Enjoy the game!';
                }
            }, 1500);
        } else if (action === 'play') {
            modalTitle.textContent = '🎮 PLAY FOR FREE';
            modalText.innerHTML = 'Select a game from our instant-play library:<br><br>🔫 Cyber Strike — Play Now<br>🏎️ Neon Drift — Play Now<br>🧙 Fantasy Quest — Play Now<br><br>Click close to continue exploring!';
        } else {
            modalTitle.textContent = '🎮 GGAME ZONE';
            modalText.textContent = 'Welcome to the ultimate gaming hub! Download, play, and enjoy the best gaming experience.';
        }
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Закрытие модального окна
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Обработчики событий для кнопок
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('download');
        });
    }

    if (playBtn) {
        playBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('play');
        });
    }

    // Закрытие по крестику
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Закрытие по клику вне модального окна
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Закрытие по клавише Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });

    // Эффект появления элементов при скролле (ленивая анимация)
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.description p, .cta-buttons');
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 100;
            if (isVisible && !el.classList.contains('animated')) {
                el.style.opacity = '1';
                el.classList.add('animated');
            }
        });
    };

    // Устанавливаем начальную прозрачность для элементов, которые еще не анимированы
    document.querySelectorAll('.description p, .cta-buttons').forEach(el => {
        if (!el.classList.contains('animated')) {
            el.style.opacity = '1';
        }
    });
    
    // Добавляем интерактивную подсветку для навигации
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const action = link.textContent.trim().toLowerCase();
            
            if (action === 'sign in') {
                openModal('sign');
                modalTitle.textContent = '🔐 SIGN IN';
                modalText.innerHTML = 'Sign in to your GGAME ZONE account:<br><br>✨ Access exclusive deals<br>🎁 Free monthly games<br>💾 Cloud saves<br><br>Demo version — just click close!';
            } else if (action === 'home') {
                // Плавный скролл наверх
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                // Показываем приветственное сообщение
                openModal('home');
                modalTitle.textContent = '🏠 GGAME ZONE';
                modalText.innerHTML = 'Welcome back to the best game downloader!<br>Find the hottest titles with lowest prices.<br>Play while waiting — always free!';
            } else if (action === 'about me') {
                openModal('about');
                modalTitle.textContent = '👾 ABOUT GGAME ZONE';
                modalText.innerHTML = 'GGAME ZONE — your #1 game downloader since 2026.<br>✓ Free games daily<br>✓ Lowest price guarantee<br>✓ Instant play browser games<br>✓ Safe & secure downloads<br><br>Created by gamers for gamers!';
            }
        });
    });

    // Добавляем эффект печати для заголовка (игровой стиль)
    const titleElement = document.querySelector('.brand-title');
    if (titleElement) {
        titleElement.addEventListener('mouseenter', () => {
            titleElement.style.transform = 'scale(1.02)';
            titleElement.style.transition = 'transform 0.2s ease';
        });
        titleElement.addEventListener('mouseleave', () => {
            titleElement.style.transform = 'scale(1)';
        });
    }

    // Консольное приветствие (для фанатов)
    console.log('%c🎮 GGAME ZONE — Best Game Downloader! 🎮', 'color: #a855f7; font-size: 16px; font-weight: bold;');
    console.log('%cDownload games with lowest prices & play instantly!', 'color: #60a5fa; font-size: 12px;');
    
    // Адаптивное предупреждение для старых браузеров (опционально)
    if (!window.CSS || !CSS.supports('backdrop-filter', 'blur(10px)')) {
        const style = document.createElement('style');
        style.textContent = `
            .nav-links, .btn-secondary {
                background: rgba(15, 23, 42, 0.95) !important;
            }
        `;
        document.head.appendChild(style);
    }
});