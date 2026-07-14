/**
 * app.js
 * This is the main JavaScript file for the MoodTunes frontend.
 * It handles user interactions, such as selecting a mood.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Select all mood buttons
    const moodButtons = document.querySelectorAll('.mood-btn');
    const recommendationsContainer = document.getElementById('music-recommendations');

    // Add click event listener to each button
    moodButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const selectedMood = event.target.getAttribute('data-mood');
            console.log(`User selected mood: ${selectedMood}`);
            
            // For now, just display a placeholder message.
            // Later, this will make an API call to the backend/Spotify API.
            displayRecommendations(selectedMood);
        });
    });

    /**
     * Updates the UI to show recommendations for the selected mood.
     * @param {string} mood - The mood selected by the user.
     */
    function displayRecommendations(mood) {
        recommendationsContainer.innerHTML = `
            <h3>Music for when you are feeling ${mood}</h3>
            <p>Spotify API integration coming soon! Stay tuned for awesome ${mood.toLowerCase()} playlists.</p>
        `;
    }
});
