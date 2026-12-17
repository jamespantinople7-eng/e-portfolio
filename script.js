
// ========================================
// Personal Profile Configuration
// ========================================

const profile = {
    email: 'jamespantinople7@gmail.com',
    github: 'https://github.com/jamespantinople7-eng',
    resume: 'james_resume.pdf '
};


// ========================================
// Mobile Navigation
// ========================================

const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

// Toggle mobile navigation
menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));
});

// Close navigation when a link is clicked
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');

        menu.setAttribute('aria-expanded', 'false');
    });
});


// ========================================
// Dynamic Copyright Year
// ========================================

document.querySelector('#year').textContent =
    new Date().getFullYear();


// ========================================
// Contact and Social Media Links
// ========================================

const links = [
    ['Email', profile.email ? 'mailto:' + profile.email : ''],
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
    ['Download résumé', profile.resume]
];

const contactLinks = document.querySelector('#contact-links');
const contactNote = document.querySelector('#contact-note');


// Generate contact buttons
for (const [label, url] of links) {

    // Skip empty links
    if (!url) {
        continue;
    }

    const link = document.createElement('a');

    link.textContent = label;
    link.href = url;
    link.className = 'btn outline';

    // Enable résumé download
    if (label === 'Download résumé') {
        link.download = '';
    }

    contactLinks.append(link);
}


// ========================================
// Contact Placeholder Visibility
// ========================================

// Hide placeholder when contact details are available
if (links.some(link => link[1])) {
    contactNote.hidden = true;
}
