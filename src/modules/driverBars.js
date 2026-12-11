// Scroll karte hi bars animate hote hain
export function initDriverBars() {
  const bars = document.querySelectorAll('.dc-fill');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.pct + '%';
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  bars.forEach((bar) => io.observe(bar));
}