// API from JSONPlaceholder (Free fake API for testing)
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Async function to load data
async function loadUsers() {
    try {
        // Show loading
        document.getElementById('userContainer').innerHTML = '<p>Loading...</p>';

        // API call
        const response = await fetch(API_URL);

        // Convert response to JSON
        const users = await response.json();

        // Display data
        displayUsers(users);

    } catch (error) {
        console.error('Error loading users:', error);
        document.getElementById('userContainer').innerHTML =
            '<p style="color: red">Error loading data!</p>';
    }
}

// Display users dynamically
function displayUsers(users) {
    const container = document.getElementById('userContainer');

    // Clear container
    container.innerHTML = '';

    // Loop through users and create cards
    users.forEach(user => {
        const userCard = createUserCard(user);
        container.appendChild(userCard);
    });
}

// Create user card element
function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Website:</strong> ${user.website}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
        <button onclick="showUserDetails(${user.id})">Details</button>
    `;

    return card;
}

// Show user details
async function showUserDetails(userId) {
    try {
        const response = await fetch(`${API_URL}/${userId}`);
        const user = await response.json();

        alert(`
            User Details:
            Name: ${user.name}
            Email: ${user.email}
            Address: ${user.address.street}, ${user.address.city}
            Phone: ${user.phone}
        `);

    } catch (error) {
        console.error('Error:', error);
    }
}

// Alternative: Using fetch with .then()
function loadPosts() {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(posts => {
            console.log('Posts:', posts);
            // Process posts
        })
        .catch(error => console.error('Error:', error));
}

// Load on page load
document.addEventListener('DOMContentLoaded', () => {
    loadUsers(); // Auto load users
});