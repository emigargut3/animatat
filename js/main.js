// Header: add 'scrolled' class after user passes the hero
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Hero half — clicking the background navigates to the section page
document.querySelectorAll('.hero__half').forEach(half => {
    half.addEventListener('click', e => {
        if (e.target.closest('.half-link')) return;
        if (half.id === 'side-prints')  window.location.href = 'prints/index.html';
        if (half.id === 'side-digital') window.location.href = 'digital/index.html';
    });
});
