document.addEventListener('DOMContentLoaded', () => {
    const searchBar = document.getElementById("searchBar");
    const recipeCards = document.querySelectorAll(".recipe-card");
    const headings = [
        document.getElementById('dishes-heading'),
        document.getElementById('dessert-heading'),
        document.getElementById('drinks-heading')
    ];// array 

    // "No Result" message create karo
    const noResults = document.createElement('p');
    noResults.textContent = 'Recipe Not Found. Please Try Searching Again.';
    noResults.style.cssText = `
    color: rgba(114, 28, 18, 1); 
    text-align: center; 
    font-size: 1.5em; 
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1000;
    display: none;       `;
    searchBar.parentNode.insertBefore(noResults, searchBar.nextSibling);

    // Search function
    searchBar.addEventListener("keyup", () => {
        const text = searchBar.value.toLowerCase();
        let found = 0;
        const searching = text.length > 0;

        // Headings hide/show
        headings.forEach(h => {
            if (h) h.style.display = searching ? 'none' : 'block';
        });

        // Cards filter
        recipeCards.forEach(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            if (title.includes(text)) {
                card.style.display = "block";
                found++;
            } else {
                card.style.display = "none";
            }
        });

        // No result message
        noResults.style.display = (searching && found === 0) ? 'block' : 'none';
    });
});
