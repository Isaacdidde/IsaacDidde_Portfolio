// --------------------------------------------
// Smooth Scrolling for Navbar Navigation
// --------------------------------------------

// Select all navigation links inside the navbar
document.querySelectorAll('.nav-link').forEach(link => {

    // Add click listener to each link
    link.addEventListener('click', function (e) {

        // Prevent the default anchor jump behavior
        // (which normally jumps instantly to the section)
        e.preventDefault();

        // Get the target section ID from the link's "href" attribute
        // Example: if href="#skills", this gives "#skills"
        const targetID = this.getAttribute('href');

        // Select the element corresponding to the ID (the section to scroll to)
        const targetSection = document.querySelector(targetID);

        // Smoothly scroll the page to the selected section
        // "behavior: smooth" enables fluid, modern scrolling animation
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});
