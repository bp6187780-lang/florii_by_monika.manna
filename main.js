// FLORii by Monika — Premium interactions

// Initialize AOS animations
document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  }

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('open');
    });
    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
      });
    });
  }

  // Subtle parallax on hero visuals
  const heroMain = document.querySelector('.hero-image-main');
  const heroSmall = document.querySelector('.hero-image-small');
  const heroBadge = document.querySelector('.hero-badge');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      if (heroMain) heroMain.style.transform = `translateY(${y * 0.08}px)`;
      if (heroSmall) heroSmall.style.transform = `translateY(${y * -0.06}px)`;
      if (heroBadge) heroBadge.style.transform = `translateY(${y * 0.12}px) rotate(${y * 0.5}deg)`;
    }
  }, { passive: true });

  // Smooth reveal for botanical accents — slight mouse parallax
  const accents = document.querySelectorAll('.accent');
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    accents.forEach((acc, i) => {
      const factor = (i + 1) * 0.5;
      acc.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  // Product card subtle tilt on hover (desktop only)
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.product-card').forEach(card => {
      const img = card.querySelector('.product-image');
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        img.style.transform = `perspective(800px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        img.style.transform = '';
      });
    });
  }

  console.log('%c FLORii by Monika ', 'background:#4a5d3a;color:#faf6f0;padding:6px 14px;border-radius:100px;font-family:serif;font-size:14px;');
});
