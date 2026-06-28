// ==========================================================================
// TYPOGRAPHIC LOADING SCREEN CONTROLLER
// ==========================================================================
const loadingScreen = document.getElementById('loadingScreen');
const loadingPercentage = document.getElementById('loadingPercentage');
const loadingBar = document.getElementById('loadingBar');

const runLoader = () => {
  let progress = 0;
  const duration = 1500; // 1.5 seconds loading time
  const intervalTime = 15;
  const increment = 100 / (duration / intervalTime);

  const timer = setInterval(() => {
    progress += increment;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      
      // Update displays to 100%
      loadingPercentage.innerText = "100";
      loadingBar.style.width = "100%";
      
      // Trigger slide-up reveal animation
      setTimeout(() => {
        loadingScreen.classList.add('loaded');
        
        // Remove overlay from accessibility tree and DOM flow once off-screen
        setTimeout(() => {
          loadingScreen.style.display = 'none';
          
          // Trigger entry transitions for visible hero fold elements
          const heroReveal = document.querySelector('.hero-section');
          if (heroReveal) {
            heroReveal.classList.add('reveal-active');
          }
        }, 800);
      }, 300);
    } else {
      const displayVal = Math.floor(progress).toString().padStart(2, '0');
      loadingPercentage.innerText = displayVal;
      loadingBar.style.width = `${progress}%`;
    }
  }, intervalTime);
};

// Run loader once the DOM content is ready
document.addEventListener('DOMContentLoaded', runLoader);

// ==========================================================================
// MOBILE MENU NAVIGATION
// ==========================================================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenuBtn.classList.toggle('open');
  navMenu.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuBtn.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

// ==========================================================================
// SECTION REVEAL & ACTIVE NAVIGATION LINK
// ==========================================================================
const sections = document.querySelectorAll('.section-reveal, section');
const revealOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    // Reveal section on scroll (exclude hero section, which is triggered by the loader)
    if (entry.isIntersecting && entry.target.classList.contains('section-reveal') && entry.target.id !== 'about') {
      entry.target.classList.add('reveal-active');
    }

    // Update active nav links
    if (entry.isIntersecting) {
      const sectionId = entry.target.getAttribute('id');
      if (sectionId) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    }
  });
}, revealOptions);

sections.forEach(section => {
  observer.observe(section);
});

// ==========================================================================
// ATHLETIC STATS COUNT-UP
// ==========================================================================
const stats = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const animateStats = () => {
  stats.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'), 10);
    const speed = 1500; // Animation duration in ms
    let current = 0;
    
    let suffix = '';
    if (stat.parentNode.id === 'statCardInternational') {
      suffix = 'x';
    } else if (stat.parentNode.id === 'statCardTotalMedals' || stat.parentNode.id === 'statCardGolds') {
      suffix = '+';
    }

    const step = () => {
      const increment = target / (speed / 16);
      current += increment;
      if (current >= target) {
        stat.innerText = target + suffix;
      } else {
        stat.innerText = Math.floor(current) + suffix;
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  });
};

const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      animateStats();
      statsAnimated = true;
    }
  });
}, { threshold: 0.4 });

if (statsSection) {
  statsObserver.observe(statsSection);
}

// ==========================================================================
// ANIME QUOTES ROTATOR WIDGET
// ==========================================================================
const quotes = [
  { text: "If you don't like your destiny, don't accept it. Instead, have the courage to change it.", author: "Naruto Uzumaki (Naruto)" },
  { text: "No matter how hard or impossible it is, never lose sight of your goal.", author: "Monkey D. Luffy (One Piece)" },
  { text: "The only way to win is to keep training, keep moving forward, and never give up.", author: "Hinata Shoyo (Haikyu!!)" },
  { text: "Strength isn't just about winning. It's about getting back up every time you fall.", author: "All Might (My Hero Academia)" },
  { text: "You should enjoy the little detours to the utmost. Because that's where you'll find the things more important than what you want.", author: "Ging Freecss (Hunter x Hunter)" }
];

const quoteText = document.querySelector('#animeQuoteBox .quote-text');
const quoteAuthor = document.querySelector('#animeQuoteBox .quote-author');
const btnNextQuote = document.getElementById('btnNextQuote');
let quoteIndex = 0;

btnNextQuote.addEventListener('click', () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  
  quoteText.style.opacity = 0;
  quoteAuthor.style.opacity = 0;
  
  setTimeout(() => {
    quoteText.innerText = `"${quotes[quoteIndex].text}"`;
    quoteAuthor.innerText = `— ${quotes[quoteIndex].author}`;
    quoteText.style.opacity = 1;
    quoteAuthor.style.opacity = 1;
  }, 220);
});

quoteText.style.transition = 'opacity 0.22s ease';
quoteAuthor.style.transition = 'opacity 0.22s ease';

// ==========================================================================
// INTERACTIVE GAMING REFLEX CONSOLE
// ==========================================================================
const gameBtnA = document.getElementById('gameBtnA');
const gameBtnB = document.getElementById('gameBtnB');
const consoleScreenStatus = document.querySelector('.console-screen .system-status');
const consoleScreenGame = document.querySelector('.console-screen .current-game');

const gameMessages = [
  { status: "Reflexes Level: MAX", game: "Combo 15x Hit!" },
  { status: "Score: 99999", game: "New High Score!" },
  { status: "Status: Level Up", game: "Skater Knight!" },
  { status: "Power: Over 9000", game: "Super Saiyan Mode!" },
  { status: "System: Online", game: "Victory Royale!" }
];
let gameMsgIndex = 0;

const triggerGameClick = () => {
  gameMsgIndex = (gameMsgIndex + 1) % gameMessages.length;
  consoleScreenStatus.innerText = gameMessages[gameMsgIndex].status;
  consoleScreenGame.innerText = gameMessages[gameMsgIndex].game;
};

gameBtnA.addEventListener('click', triggerGameClick);
gameBtnB.addEventListener('click', triggerGameClick);

// ==========================================================================
// CONTACT FORM SUBMISSION
// ==========================================================================
const contactForm = document.getElementById('contactForm');
const formSuccessMsg = document.getElementById('formSuccessMsg');
const btnSubmitForm = document.getElementById('btnSubmitForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  btnSubmitForm.disabled = true;
  btnSubmitForm.innerHTML = 'Sending... <span class="material-symbols-rounded">autorenew</span>';
  
  setTimeout(() => {
    contactForm.reset();
    btnSubmitForm.style.display = 'none';
    formSuccessMsg.style.display = 'flex';
  }, 1000);
});

// ==========================================================================
// SCROLL BACK TO TOP
// ==========================================================================
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTopBtn.style.opacity = 1;
    backToTopBtn.style.pointerEvents = 'all';
  } else {
    backToTopBtn.style.opacity = 0;
    backToTopBtn.style.pointerEvents = 'none';
  }
});

backToTopBtn.style.opacity = 0;
backToTopBtn.style.pointerEvents = 'none';
backToTopBtn.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
