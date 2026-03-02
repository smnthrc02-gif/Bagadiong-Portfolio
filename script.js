
// Page Navigation Logic
const pages = ["homePage", "bodyPage", "skillsPage", "reflectionPage", "contactsPage"];
const pageNames = ["HOME", "BODY", "SKILLS & PROJECTS", "REFLECTION", "CONTACTS"];
let currentPage = 0;

function showPage(index) {
    pages.forEach((id, i) => {
        document.getElementById(id).classList.toggle("active", i === index);
    });

    // Update the page name in the middle
    document.getElementById("pageName").textContent = pageNames[index];
}

function nextPage() {
    if (currentPage < pages.length - 1) {
        currentPage++;
        showPage(currentPage);
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        showPage(currentPage);
    }
}

// Initialize first page
showPage(currentPage);