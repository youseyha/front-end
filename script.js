// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('cta-btn');

    // Add a click event listener to the button
    button.addEventListener('click', () => {
        // Change the button text and background color dynamically
        button.textContent = "Awesome!";
        button.style.backgroundColor = "#28a745"; // Green success color
        
        // Create a fun alert greeting
        alert("Welcome to your new frontend website! 🚀");
    });
});