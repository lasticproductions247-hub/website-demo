// ...existing code...
// Animate skill bars when skills section enters viewport
const skillsSection = document.getElementById('slide-skills');
const progressBars = document.querySelectorAll('.skill-progress');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        progressBars.forEach((bar) => {
          const width = bar.getAttribute('data-width');
          const delay = bar.getAttribute('data-delay') || '0s';
          bar.style.setProperty('--width', width);
          bar.style.animationDelay = delay;
          bar.classList.add('animate');
        });
        observer.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);

if (skillsSection) observer.observe(skillsSection);

// Click-to-copy for contact items
document.querySelectorAll('.copyable').forEach((el) => {
  el.addEventListener('click', async () => {
    const text = el.getAttribute('data-copy') || el.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      el.style.color = '#ff9966';
      setTimeout(() => (el.style.color = ''), 800);
    } catch (e) {
      console.warn('Clipboard copy failed', e);
    }
  });
});
// ...existing code...