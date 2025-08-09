// assets/js/main.js

document.addEventListener("DOMContentLoaded", function () {
    // Get current page file name (e.g., "projects.html")
    let currentPage = window.location.pathname.split("/").pop();

    // If empty (like on GitHub Pages root), default to index.html
    if (currentPage === "") {
        currentPage = "index.html";
    }

    // Find all navbar links
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");

        // If link matches current page, add active class
        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
});
