/* ============================
   NETFLIX CLONE - JAVASCRIPT
   ============================ */

// ============= DOM Elements =============
const navbar = document.getElementById('navbar');
const movieModal = document.getElementById('movieModal');
const loginModal = document.getElementById('loginModal');
const loadingSpinner = document.getElementById('loading');
const heroEmail = document.getElementById('heroEmail');

// ============= Movie Data (Mock Data) =============
// In a real application, this would come from an API
const movieData = {
    0: {
        title: 'Quantum Realm',
        rating: 8.5,
        description: 'An epic sci-fi adventure where a team of elite scientists must navigate through alternate dimensions to save the world from a catastrophic event. Filled with stunning visuals, mind-bending plot twists, and unforgettable action sequences.'
    },
    1: {
        title: 'Shadow Peak',
        rating: 7.8,
        description: 'A gripping thriller set in the mountains where a detective must uncover the truth behind mysterious disappearances. With incredible cinematography and stellar performances, this film will keep you on the edge of your seat.'
    },
    2: {
        title: 'Neon Nights',
        rating: 8.2,
        description: 'A neon-soaked cyberpunk noir that explores the dark underbelly of a futuristic megacity. Follow a rogue hacker as they navigate a world of corporate corruption, artificial intelligence, and moral ambiguity.'
    },
    3: {
        title: 'The Last Fight',
        rating: 7.9,
        description: 'An inspiring sports drama about an underdog boxer who must overcome personal demons to win the championship. Features jaw-dropping fight choreography and powerful character development.'
    },
    4: {
        title: 'Time Thieves',
        rating: 8.0,
        description: 'A mind-bending thriller about a team of criminals who discover the ability to manipulate time. With twists at every turn, this film challenges your perception of reality itself.'
    }
};

/* ============= NAVBAR SCROLL EFFECT ============= */
// Make navbar background dark when user scrolls
window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ============= MODAL FUNCTIONS ============= */

/**
 * Open movie details modal
 * Extracts movie information from clicked poster card
 */
function openModal(element) {
    // Get movie card data
    const movieCard = element.closest('.movie-card');
    const movieTitle = movieCard.querySelector('.movie-info h3').textContent;
    const movieRating = movieCard.querySelector('.movie-info p').textContent;
    const movieImage = movieCard.querySelector('.movie-poster').src;
    
    // Get mock description based on title
    let description = 'This is an amazing movie that you must watch! With incredible performances, stunning cinematography, and a storyline that will keep you engaged from start to finish.';
    
    // Update modal content
    document.getElementById('modalTitle').textContent = movieTitle;
    document.getElementById('modalRating').textContent = movieRating;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('modalPoster').src = movieImage;
    
    // Show modal with animation
    movieModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

/**
 * Close movie details modal
 */
function closeModal() {
    movieModal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable background scroll
}

/**
 * Open login modal
 */
function openLoginModal() {
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Close login modal
 */
function closeLoginModal() {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

/**
 * Handle login form submission
 */
function handleLogin(event) {
    event.preventDefault();
    
    // Show loading animation
    showLoading();
    
    // Simulate login delay
    setTimeout(function() {
        hideLoading();
        closeLoginModal();
        // Show success message (you can replace this with a toast notification)
        alert('✓ Successfully signed in!');
    }, 2000);
}

/**
 * Handle Get Started button click
 */
function handleGetStarted() {
    const email = heroEmail.value;
    
    if (email.trim() === '') {
        alert('Please enter your email address');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Simulate sending data
    showLoading();
    
    setTimeout(function() {
        hideLoading();
        alert('✓ Email registered successfully! Check your inbox.');
        heroEmail.value = ''; // Clear input
    }, 1500);
}

/**
 * Simple email validation
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* ============= MODAL ACTIONS ============= */

/**
 * Play movie (bonus feature)
 */
function playMovie() {
    alert('🎬 Playing movie... (This is a frontend demo only)');
}

/**
 * Add movie to watchlist (bonus feature)
 */
function addToWatchlist() {
    const title = document.getElementById('modalTitle').textContent;
    alert(`✓ ${title} added to your list!`);
}

/* ============= HORIZONTAL SCROLL FUNCTIONS ============= */

/**
 * Scroll movie row left or right
 * direction: 1 for right, -1 for left
 */
function scrollRow(button, direction) {
    // Get the movies wrapper (parent of button)
    const rowContainer = button.closest('.row-container');
    const moviesWrapper = rowContainer.querySelector('.movies-wrapper');
    
    // Calculate scroll amount (width of one movie card + gap)
    const scrollAmount = 250 + 15; // 250px card width + 15px gap
    
    // Smooth scroll
    moviesWrapper.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

/* ============= LOADING ANIMATION ============= */

/**
 * Show loading spinner
 */
function showLoading() {
    loadingSpinner.classList.add('active');
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loadingSpinner.classList.remove('active');
}

/**
 * Initialize loading animation on page load
 */
window.addEventListener('load', function() {
    hideLoading();
});

/* ============= KEYBOARD EVENTS ============= */

/**
 * Close modals when pressing Escape key
 */
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        if (movieModal.classList.contains('active')) {
            closeModal();
        }
        if (loginModal.classList.contains('active')) {
            closeLoginModal();
        }
    }
});

/**
 * Open login modal when pressing Ctrl+L or Cmd+L
 */
document.addEventListener('keydown', function(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
        event.preventDefault();
        openLoginModal();
    }
});

/* ============= MODAL BACKDROP CLICKS ============= */

/**
 * Close modal when clicking outside of modal content
 */
movieModal.addEventListener('click', function(event) {
    if (event.target === movieModal) {
        closeModal();
    }
});

loginModal.addEventListener('click', function(event) {
    if (event.target === loginModal) {
        closeLoginModal();
    }
});

/* ============= HERO EMAIL INPUT ENTER KEY ============= */

/**
 * Trigger Get Started when pressing Enter in email input
 */
heroEmail.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        handleGetStarted();
    }
});

/* ============= SMOOTH SCROLL ON ANCHOR LINKS ============= */

/**
 * Enable smooth scrolling for all anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            event.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

/* ============= MOVIE CARD HOVER EFFECT ============= */

/**
 * Enhanced hover effect for movie cards on desktop
 * This adds additional visual feedback beyond CSS
 */
document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Add subtle shadow on hover
        this.style.boxShadow = '0 10px 30px rgba(229, 9, 20, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

/* ============= RESPONSIVE MOVIE GRID ============= */

/**
 * Adjust visible movies based on screen size
 */
function adjustMovieCardSize() {
    const screenWidth = window.innerWidth;
    const movieCards = document.querySelectorAll('.movie-card');
    
    movieCards.forEach(card => {
        if (screenWidth < 480) {
            card.style.flex = '0 0 140px';
        } else if (screenWidth < 768) {
            card.style.flex = '0 0 180px';
        } else if (screenWidth < 1024) {
            card.style.flex = '0 0 220px';
        } else {
            card.style.flex = '0 0 250px';
        }
    });
}

// Adjust on load and resize
window.addEventListener('load', adjustMovieCardSize);
window.addEventListener('resize', adjustMovieCardSize);

/* ============= CONSOLE MESSAGE (Easter Egg) ============= */

/**
 * Fun message for developers checking the console
 */
console.log('%c🎬 Netflix Clone', 'color: #e50914; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #00ff00; font-size: 14px;');
console.log('%cOpen the DevTools and explore! No frameworks used. Pure vanilla JS.', 'color: #ffd700; font-size: 12px;');

/* ============= ANALYTICS (Optional) ============= */

/**
 * Track user interactions (for demo purposes)
 */
function trackEvent(eventName, data = {}) {
    console.log(`📊 Event: ${eventName}`, data);
}

// Track modal opens
document.addEventListener('click', function(event) {
    if (event.target.closest('.movie-card')) {
        trackEvent('Movie Card Clicked', { 
            movie: event.target.closest('.movie-card').querySelector('.movie-info h3').textContent 
        });
    }
});

/* ============= PRELOAD IMAGES (Performance Optimization) ============= */

/**
 * Preload poster images for better performance
 */
window.addEventListener('load', function() {
    document.querySelectorAll('.movie-poster').forEach(img => {
        const preloadImg = new Image();
        preloadImg.src = img.src;
    });
});

/* ============= SCROLL TO TOP BUTTON (Bonus) ============= */

/**
 * Create and manage scroll-to-top button
 */
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.id = 'scrollToTopBtn';
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background-color: #e50914;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 20px;
    z-index: 999;
    display: none;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(229, 9, 20, 0.4);
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

// Scroll to top when clicked
scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    trackEvent('Scroll to Top Clicked');
});

// Hover effect for scroll to top button
scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.backgroundColor = '#c9070c';
    this.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.backgroundColor = '#e50914';
    this.style.transform = 'scale(1)';
});

/* ============= INITIALIZATION ============= */

/**
 * Initialize the application
 */
function initializeApp() {
    console.log('🚀 Netflix Clone initialized successfully!');
    
    // Adjust movie card sizes
    adjustMovieCardSize();
    
    // Additional initialization code can be added here
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

/* ============= HERO VIDEO PLAYBACK CHECK & FALLBACK ============= */
(function setupHeroVideoFallback() {
    const video = document.querySelector('.hero-video');
    if (!video) return;

    // Create overlay play button
    const overlay = document.createElement('div');
    overlay.className = 'video-play-overlay';
    overlay.innerHTML = `<button aria-label="Play background video">► Play Video</button>`;
    const playBtn = overlay.querySelector('button');
    const hero = document.querySelector('.hero');
    hero.appendChild(overlay);

    // Try to play immediately (some browsers return a promise)
    const playAttempt = video.play();
    if (playAttempt !== undefined) {
        playAttempt.then(() => {
            // Playing succeeded; ensure overlay hidden
            overlay.style.display = 'none';
        }).catch((err) => {
            // Autoplay blocked — show overlay for user interaction
            console.warn('Autoplay blocked or video play failed:', err);
            overlay.style.display = 'block';
        });
    }

    // If video errors, show overlay
    video.addEventListener('error', (e) => {
        console.error('Video playback error:', e);
        overlay.style.display = 'block';
    });

    // Play when user clicks overlay
    playBtn.addEventListener('click', function() {
        video.play().then(() => {
            overlay.style.display = 'none';
        }).catch(err => {
            console.error('Play after user gesture failed:', err);
            // Still show overlay so user can try again
            overlay.style.display = 'block';
        });
    });
})();
