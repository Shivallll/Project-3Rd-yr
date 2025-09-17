
// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Redirect to freelancer profile when clicking a gig
document.querySelectorAll('.gig-card').forEach(card => {
    card.addEventListener('click', () => {
        // Save clicked freelancer info in localStorage
        const freelancerName = card.querySelector('p').innerText;
        const gigTitle = card.querySelector('h3').innerText;
        const gigPrice = card.querySelector('span').innerText;
        localStorage.setItem('freelancerName', freelancerName);
        localStorage.setItem('gigTitle', gigTitle);
        localStorage.setItem('gigPrice', gigPrice);

        window.location.href = 'profile.html';
    });
});

// Populate profile page dynamically
if(window.location.pathname.includes('profile.html')) {
    const nameEl = document.querySelector('.profile-info h1');
    const bioEl = document.querySelector('.profile-about p');
    const gigTitleEl = document.querySelector('.profile-portfolio h2');

    if(nameEl) nameEl.innerText = localStorage.getItem('freelancerName') || "Jane Doe";
    if(bioEl) bioEl.innerText = `Hi! I'm ${localStorage.getItem('freelancerName') || 'Jane Doe'}, a professional in my field.`;
    if(gigTitleEl) gigTitleEl.innerText = `${localStorage.getItem('gigTitle') || 'Portfolio'}`;
}

// Example category filtering on gigs page
const categoryFilter = document.getElementById('categoryFilter'); // select dropdown
if(categoryFilter) {
    categoryFilter.addEventListener('change', () => {
        const selected = categoryFilter.value.toLowerCase();
        const gigs = document.querySelectorAll('.gig-card');
        gigs.forEach(g => {
            const title = g.querySelector('h3').innerText.toLowerCase();
            if(selected === 'all' || title.includes(selected)) g.style.display = '';
            else g.style.display = 'none';
        });
    });
}
document.querySelectorAll('.user').forEach(user => {
    user.addEventListener('click', () => {
        const userName = user.querySelector('span').innerText;
        localStorage.setItem('chatWith', userName);
        window.location.href = 'messages.html';
    });
});

// Populate messages dynamically
if(window.location.pathname.includes('messages.html')) {
    const chatWith = localStorage.getItem('chatWith') || 'Freelancer';
    const chatTitle = document.createElement('h2');
    chatTitle.innerText = `Chat with ${chatWith}`;
    chatTitle.style.textAlign = 'center';
    chatTitle.style.marginBottom = '20px';
    document.querySelector('.messages-container').prepend(chatTitle);
}


// Render gigs dynamically
const gigsGrid = document.getElementById('gigsGrid');

function renderGigs(category = "all") {
    gigsGrid.innerHTML = ""; // Clear previous
    freelancers.forEach(freelancer => {
        freelancer.gigs.forEach(gig => {
            if(category !== "all" && !gig.title.toLowerCase().includes(category)) return;

            const gigCard = document.createElement('div');
            gigCard.classList.add('gig-card');
            gigCard.dataset.freelancerId = freelancer.id;

            gigCard.innerHTML = `
                <img src="${freelancer.photo}" alt="${gig.title}">
                <h3>${gig.title}</h3>
                <p>${freelancer.name}</p>
                <span>${gig.price}</span>
            `;
            gigsGrid.appendChild(gigCard);

            // Click to open profile
            gigCard.addEventListener('click', () => {
                localStorage.setItem('freelancerId', freelancer.id);
                window.location.href = 'profile.html';
            });
        });
    });
}

renderGigs(); // initial render

// Category filter
const categoryFilter = document.getElementById('categoryFilter');
if(categoryFilter){
    categoryFilter.addEventListener('change', () => {
        const selected = categoryFilter.value.toLowerCase();
        renderGigs(selected === 'all' ? "all" : selected);
    });
}

const freelancerId = localStorage.getItem('freelancerId');
if(freelancerId){
    const freelancer = freelancers.find(f => f.id == freelancerId);

    if(freelancer){
        // Profile header
        document.querySelector('.profile-info h1').innerText = freelancer.name;
        document.querySelector('.profile-info p').innerText = freelancer.title;
        document.querySelector('.profile-stats').innerHTML = `
            <span>⭐ ${freelancer.rating} (${freelancer.reviews} Reviews)</span>
            <span>💼 ${freelancer.gigs.length} Completed Projects</span>
            <span>⏱️ ${freelancer.experience} yrs Experience</span>
        `;

        // About section
        document.querySelector('.profile-about p').innerText = freelancer.bio;

        // Portfolio
        const portfolioGrid = document.querySelector('.portfolio-grid');
        portfolioGrid.innerHTML = "";
        freelancer.portfolio.forEach(img => {
            const div = document.createElement('div');
            div.classList.add('portfolio-item');
            div.innerHTML = `<img src="${img}" alt="Portfolio">`;
            portfolioGrid.appendChild(div);
        });
    }
}
