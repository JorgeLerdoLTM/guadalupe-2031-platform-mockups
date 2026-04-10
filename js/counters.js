/* ============================================
   GUADALUPE 2031 - Counter Animations
   ============================================ */

function initCounters() {
  const counters = document.querySelectorAll('.count-up');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target);
  const format = element.dataset.format;
  const duration = 2000;
  const startTime = performance.now();

  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutExpo(progress);
    const current = Math.floor(easedProgress * target);

    if (format === 'currency') {
      element.textContent = formatCurrency(current);
    } else {
      element.textContent = formatNumber(current);
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      // Ensure final value is exact
      if (format === 'currency') {
        element.textContent = formatCurrency(target);
      } else {
        element.textContent = formatNumber(target);
      }
    }
  }

  requestAnimationFrame(update);
}

function formatNumber(num) {
  return num.toLocaleString('en-US');
}

function formatCurrency(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(0) + 'K';
  }
  return num.toLocaleString('en-US');
}

document.addEventListener('DOMContentLoaded', initCounters);
