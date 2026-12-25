// Dynamic footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((el) => observer.observe(el));

// Skill bar animation
const bars = document.querySelectorAll('.skill-fill');
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = `${entry.target.dataset.width}%`;
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
bars.forEach((bar) => barObserver.observe(bar));

// Project category filter + empty state
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const emptyNote = document.getElementById('projects-empty');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
      if (match) visibleCount += 1;
    });

    if (emptyNote) {
      emptyNote.hidden = visibleCount > 0;
    }
  });
});

// Copy email address
const copyBtn = document.querySelector('.copy-btn');
const copyStatus = document.getElementById('copy-status');

if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.copy || '';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
      if (copyStatus) copyStatus.textContent = `Copied ${email} to clipboard.`;
    } catch {
      copyBtn.textContent = 'Failed';
      if (copyStatus) copyStatus.textContent = `Copy manually: ${email}`;
    }
    window.setTimeout(() => {
      copyBtn.textContent = 'Copy';
    }, 1800);
  });
}

// Nav active link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let currentId = '';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 90) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.style.color = link.getAttribute('href') === `#${currentId}` ? 'var(--cyan)' : '';
  });
});
