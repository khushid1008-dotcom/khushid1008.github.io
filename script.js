// Scroll animation
const boxes = document.querySelectorAll(
'.skill-box, .project-card, .edu-box, .goal-box, .cert-card, .stat-box, .home-stat'
);

const observer = new IntersectionObserver(function(entries) {
entries.forEach(function(entry) {
if (entry.isIntersecting) {
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
}
});
});

boxes.forEach(function(box) {
box.style.opacity = '0';
box.style.transform = 'translateY(30px)';
box.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
observer.observe(box);
});

// Contact form
function sendMessage(btn) {
btn.textContent = 'Sent ✓';
btn.style.background = '#00ff88';
btn.disabled = true;
setTimeout(function() {
btn.textContent = 'Send Message →';
btn.style.background = '';
btn.disabled = false;
}, 3000);
}
