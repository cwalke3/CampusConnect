
# CampusConnect

## Project Overview

CampusConnect is a student-focused web application designed to help LaGrange College students discover campus events, access student resources, and explore information retrieved from an external API.

The project demonstrates responsive web design, accessibility, Bootstrap integration, JavaScript interactivity, and external API integration.

## Project Links

- Live Website: https://cwalke3.github.io/CampusConnect/
- GitHub Repository: https://github.com/cwalke3/CampusConnect

## Website Pages

- Home: Introduction to CampusConnect and its features.
- Events: Campus events with interactive search functionality.
- Resources: Student resources and external API data.

## Key Features

- Responsive desktop, tablet, and mobile layouts.
- Bootstrap navigation, buttons, and cards.
- Interactive welcome button.
- Real-time campus event filtering.
- Search result counts and no-results messages.
- External API integration using JavaScript fetch().
- API loading messages and error handling.
- Accessible navigation and keyboard focus indicators.
- Reduced-motion support.
- Custom CSS styling and media queries.

## Technologies Used

### Front-End

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- JSONPlaceholder API
- GitHub Pages

### Original Back-End Application

- Python
- Flask
- SQLite
- Requests
- BeautifulSoup
- Selenium

## Final Project Improvements

The following improvements were implemented during final project development:

### 1. Homepage Improvements

- Updated project descriptions for the final release.
- Improved communication of the website's purpose and features.

### 2. JavaScript Improvements

- Improved welcome button feedback.
- Added event search result counts.
- Added a message when no matching events are found.
- Improved API response validation and error handling.
- Added accessible status announcements.

### 3. Responsive Design and Accessibility

- Improved mobile button sizing.
- Added tablet-specific styling.
- Improved navigation highlighting.
- Prevented long API content from overflowing.
- Improved mobile spacing and readability.

## API Integration

CampusConnect uses the JSONPlaceholder public API to demonstrate retrieving and displaying external data.

API endpoint:

https://jsonplaceholder.typicode.com/posts?_limit=5

JavaScript retrieves sample JSON data and dynamically creates resource cards. The application includes loading messages, response validation, and error handling.

The API returns demonstration content rather than actual campus records.

## How to Use the Website

1. Open the live website using the GitHub Pages link.
2. Select Get Started on the homepage.
3. Navigate to the Events page to browse and search campus events.
4. Navigate to the Resources page to explore student resources.
5. Select the API button to retrieve external data.

## Project Structure

    CampusConnect/
        docs/
            index.html
            events.html
            resources.html
            css/
                style.css
            js/
                script.js
        db/
        routes/
        templates/
        app.py
        README.md

## Original Flask Application

The repository also contains the original Flask application, which includes SQLite database integration, campus event scraping, manual event entry, and server-side API requests.

The GitHub Pages version is a standalone front-end application and does not require the Flask server to run.

### Running the Flask Application Locally

Install dependencies:

    pip install flask requests beautifulsoup4 selenium

Set up the database:

    sqlite3 db/campusconnect.db < db/schema.sql

Add starter data:

    python3 db/seed_data.py

Start the application:

    python3 app.py

Open the application:

    http://127.0.0.1:5001/

## Future Improvements

- Integrate live campus event information.
- Add student organization directories.
- Add personalized student accounts.
- Allow students to save favorite events.
- Expand academic resource integrations.

## Conclusion

CampusConnect demonstrates the web development skills learned throughout the course, including HTML, CSS, Bootstrap, JavaScript, responsive design, accessibility, API integration, and GitHub deployment.

Developed as a Web Development Final Project at LaGrange College.
