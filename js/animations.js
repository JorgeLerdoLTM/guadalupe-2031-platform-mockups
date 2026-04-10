/* ============================================
   GUADALUPE 2031 - Scroll Animations (Fixed)
   ============================================ */

function initScrollAnimations() {
  // Reveal on scroll using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Progress bar - observe the SECTION not the tiny bar
  const donationsSection = document.getElementById('donaciones');
  if (donationsSection) {
    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Trigger all progress bars in this section
          donationsSection.querySelectorAll('.progress-bar__fill').forEach(bar => {
            setTimeout(() => bar.classList.add('animated'), 500);
          });
          // Trigger donor wall
          const donorWall = document.getElementById('donorWall');
          if (donorWall) {
            const avatars = donorWall.querySelectorAll('.donor-avatar');
            avatars.forEach((avatar, i) => {
              setTimeout(() => avatar.classList.add('visible'), 800 + i * 80);
            });
          }
          progressObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    progressObserver.observe(donationsSection);
  }

  // Phone wizard sync - animate the phone progress dots in sync with laptop wizard
  const phoneSteps = document.querySelectorAll('.phone-step-dot');
  if (phoneSteps.length === 3) {
    let phoneStep = 0;
    setInterval(() => {
      phoneStep = (phoneStep + 1) % 3;
      phoneSteps.forEach((dot, i) => {
        dot.style.background = i === phoneStep ? 'var(--dorado)' : 'var(--gris-verde)';
      });
    }, 3000);
  }

  // Testimonial scroll - start only when visible
  const testiSection = document.getElementById('testimonios');
  if (testiSection) {
    const grids = testiSection.querySelectorAll('.testi-grid, .testi-grid-phone');
    grids.forEach(grid => {
      grid.style.animationPlayState = 'paused';
    });

    const testiObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          grids.forEach(grid => {
            grid.style.animationPlayState = 'running';
          });
        }
      });
    }, { threshold: 0.1 });
    testiObserver.observe(testiSection);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
});
