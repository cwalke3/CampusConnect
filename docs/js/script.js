
 // Wait until the webpage has fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Display an interactive welcome message
    const welcomeButton = document.getElementById("welcomeButton");
    const welcomeMessage = document.getElementById("welcomeMessage");

    if (welcomeButton && welcomeMessage) {
        welcomeButton.addEventListener("click", function () {
            welcomeMessage.textContent =
                "Welcome to CampusConnect! Explore campus events and student resources.";

            welcomeButton.textContent = "Welcome!";
            welcomeMessage.classList.add("fw-bold");
        });
    }

    // Filter campus events and display search feedback
    const searchInput = document.getElementById("eventSearch");

    if (searchInput) {
        const eventCards = document.querySelectorAll(".event-card");

        const searchMessage = document.createElement("p");
        searchMessage.className = "mt-3";
        searchMessage.setAttribute("aria-live", "polite");

        searchInput.insertAdjacentElement("afterend", searchMessage);

        searchInput.addEventListener("input", function () {
            const searchTerm = searchInput.value.trim().toLowerCase();
            let matchCount = 0;

            eventCards.forEach(function (card) {
                const content = card.textContent.toLowerCase();
                const matches = content.includes(searchTerm);

                card.hidden = !matches;

                if (matches) {
                    matchCount++;
                }
            });

            // Inform users when no events match their search
            if (searchTerm === "") {
                searchMessage.textContent = "";
            } else if (matchCount === 0) {
                searchMessage.textContent =
                    "No matching events found. Try another search.";
            } else {
                searchMessage.textContent =
                    matchCount + " matching event(s) found.";
            }
        });
    }

    // Retrieve data from an external public API
    const apiButton = document.getElementById("loadApiButton");
    const apiResults = document.getElementById("apiResults");

    if (apiButton && apiResults) {

        // Make API status updates accessible
        apiResults.setAttribute("aria-live", "polite");

        apiButton.addEventListener("click", async function () {
            apiResults.textContent = "Loading data...";
            apiButton.disabled = true;
            apiResults.setAttribute("aria-busy", "true");

            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts?_limit=5"
                );

                // Check for unsuccessful API responses
                if (!response.ok) {
                    throw new Error("Unable to load API data.");
                }

                const data = await response.json();

                // Validate the returned API data
                if (!Array.isArray(data) || data.length === 0) {
                    apiResults.textContent = "No data is available.";
                    return;
                }

                apiResults.replaceChildren();

                // Create accessible resource cards dynamically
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

                console.error("API request failed:", error);

            } finally {
                apiButton.disabled = false;
                apiResults.setAttribute("aria-busy", "false");
            }
        });
    }
});
