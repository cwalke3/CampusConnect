
// Wait until the webpage has loaded
document.addEventListener("DOMContentLoaded", function () {

    // Display a welcome message when the button is clicked
    const welcomeButton = document.getElementById("welcomeButton");
    const welcomeMessage = document.getElementById("welcomeMessage");

    if (welcomeButton && welcomeMessage) {
        welcomeButton.addEventListener("click", function () {
            welcomeMessage.textContent =
                "Welcome to CampusConnect! Explore campus events and student resources.";
        });
    }

    // Filter campus events using the search input
    const searchInput = document.getElementById("eventSearch");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            const searchTerm = searchInput.value.toLowerCase();
            const eventCards = document.querySelectorAll(".event-card");

            eventCards.forEach(function (card) {
                const content = card.textContent.toLowerCase();
                card.hidden = !content.includes(searchTerm);
            });
        });
    }

    // Fetch public API data
    const apiButton = document.getElementById("loadApiButton");
    const apiResults = document.getElementById("apiResults");

    if (apiButton && apiResults) {
        apiButton.addEventListener("click", async function () {
            apiResults.textContent = "Loading data...";
            apiButton.disabled = true;

            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts?_limit=5"
                );

                if (!response.ok) {
                    throw new Error("Unable to load API data.");
                }

                const data = await response.json();

                apiResults.replaceChildren();

                data.forEach(function (post) {
                    const article = document.createElement("article");
                    article.className = "resource-card";

                    const title = document.createElement("h3");
                    title.textContent = post.title;

                    const description = document.createElement("p");
                    description.textContent = post.body;

                    article.append(title, description);
                    apiResults.appendChild(article);
                });

            } catch (error) {
                apiResults.textContent =
                    "Unable to load data. Please try again later.";
            } finally {
                apiButton.disabled = false;
            }
        });
    }
});
