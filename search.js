// Gig Search Filter
const gigSearchInput = document.getElementById('gigSearch');
const gigsGrid = document.getElementById('gigsGrid');
const gigCards = gigsGrid.querySelectorAll('.gig-card');

gigSearchInput.addEventListener('input', () => {
    const filter = gigSearchInput.value.toLowerCase();
    gigCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const freelancer = card.querySelector('p').textContent.toLowerCase();
        if (title.includes(filter) || freelancer.includes(filter)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
});
