const API_URL = 'http://localhost:8080/api/events';

// DOM Elements
const eventsContainer = document.getElementById('events-container');
const addEventForm = document.getElementById('add-event-form');
const btnUpcoming = document.getElementById('btn-upcoming');
const btnPast = document.getElementById('btn-past');
const API_URL = 'http://localhost:8080/api/events';

// DOM Elements
const eventsContainer = document.getElementById('events-container');
const addEventForm = document.getElementById('add-event-form');
const btnUpcoming = document.getElementById('btn-upcoming');
const btnPast = document.getElementById('btn-past');

// Add this line right here:
const currentUserRole = 'student'; // Change to 'admin' to test the form

// State Variables
let allEvents = [];

// State Variables
let allEvents = [];
let currentView = 'upcoming'; // Can be 'upcoming' or 'past'

// Replace the old DOMContentLoaded line with this:
document.addEventListener('DOMContentLoaded', () => {
    fetchEvents();
    checkPermissions(); 
});

// Tab Listeners
btnUpcoming.addEventListener('click', () => {
    currentView = 'upcoming';
    btnUpcoming.classList.add('active');
    btnPast.classList.remove('active');
    renderEvents();
});

btnPast.addEventListener('click', () => {
    currentView = 'past';
    btnPast.classList.add('active');
    btnUpcoming.classList.remove('active');
    renderEvents();
});

// Helper Function: Get Date String (YYYY-MM-DD) for today
function getTodayString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

// 1. Fetch Data
async function fetchEvents() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network error');
        allEvents = await response.json();
        renderEvents();
    } catch (error) {
        console.log("Loading fallback dummy data...");
        const todayStr = getTodayString();
        
        // Dummy data covering all 3 scenarios
        allEvents = [
            { id: 1, name: "Intro to Machine Learning", department: "Computer Science", date: "2026-05-15", venue: "Lab 3" },
            { id: 2, name: "Robotics Workshop", department: "Mechanical", date: todayStr, venue: "Main Workshop" },
            { id: 3, name: "DSA Revision Session", department: "Computer Science", date: "2026-02-10", venue: "Lecture Hall A" }
        ];
        renderEvents();
    }
}

// 2. Render Data
function renderEvents() {
    eventsContainer.innerHTML = ''; 
    const todayStr = getTodayString();

    // Filter events based on the active tab
    const filteredEvents = allEvents.filter(event => {
        if (currentView === 'upcoming') {
            return event.date >= todayStr;
        } else {
            return event.date < todayStr;
        }
    });

    if (filteredEvents.length === 0) {
        eventsContainer.innerHTML = `<p>No ${currentView} events found.</p>`;
        return;
    }

    // Sort events (Closest dates first)
    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach(event => {
        // Determine Status and Badge Color
        let status = "Upcoming";
        let badgeClass = "status-upcoming";

        if (event.date < todayStr) {
            status = "Completed";
            badgeClass = "status-completed";
        } else if (event.date === todayStr) {
            status = "Happening Today";
            badgeClass = "status-today";
        }

        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <div class="status-badge ${badgeClass}">${status}</div>
            <h3>${event.name}</h3>
            <div class="event-tags">${event.department}</div>
            <div class="event-details">
                <span>📅 <strong>Date:</strong> ${event.date}</span>
                <span>📍 <strong>Venue:</strong> ${event.venue}</span>
            </div>
        `;
        eventsContainer.appendChild(card);
    });
}

// 3. Handle Form Submission
addEventForm.addEventListener('submit', async function(e) {
    e.preventDefault(); 

    const newEvent = {
        id: Date.now(), // Fake ID for local testing
        name: document.getElementById('eventName').value,
        department: document.getElementById('department').value,
        date: document.getElementById('eventDate').value,
        venue: document.getElementById('venue').value
    };

    // For local fallback, just push it to the array and re-render
    allEvents.push(newEvent);
    alert('Event successfully added! (Local Memory)');
    addEventForm.reset(); 
    
    // Automatically switch to the view where the new event belongs
    const todayStr = getTodayString();
    if (newEvent.date < todayStr) {
        btnPast.click();
    } else {
        btnUpcoming.click();
    }
});
// ... your existing addEventForm listener code above ...

// Add this at the very bottom of app.js
function checkPermissions() {
    const adminPanel = document.querySelector('.admin-panel');
    
    if (currentUserRole !== 'admin') {
        adminPanel.classList.add('hidden');
    } else {
        adminPanel.classList.remove('hidden');
    }
}// Server settings
const API_URL = 'http://localhost:8080/api/events';

// --- ROLE SIMULATION ---
// Change this string to 'admin' to reveal the Post Event form.
// Change it to 'student' to hide it.
const currentUserRole = 'student'; 

// DOM Elements
const eventsContainer = document.getElementById('events-container');
const addEventForm = document.getElementById('add-event-form');
const btnUpcoming = document.getElementById('btn-upcoming');
const btnPast = document.getElementById('btn-past');

// State Variables
let allEvents = [];
let currentView = 'upcoming'; 

// Run when the page loads
document.addEventListener('DOMContentLoaded', () => {
    fetchEvents();
    checkPermissions(); 
});

// Hide/Show Admin Panel based on role
function checkPermissions() {
    const adminPanel = document.querySelector('.admin-panel');
    if (currentUserRole !== 'admin') {
        adminPanel.classList.add('hidden');
    } else {
        adminPanel.classList.remove('hidden');
    }
}

// Tab Listeners
btnUpcoming.addEventListener('click', () => {
    currentView = 'upcoming';
    btnUpcoming.classList.add('active');
    btnPast.classList.remove('active');
    renderEvents();
});

btnPast.addEventListener('click', () => {
    currentView = 'past';
    btnPast.classList.add('active');
    btnUpcoming.classList.remove('active');
    renderEvents();
});

// Helper Function: Get Date String (YYYY-MM-DD) for today
function getTodayString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
}

// Fetch Data
async function fetchEvents() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network error');
        allEvents = await response.json();
        renderEvents();
    } catch (error) {
        console.log("Loading fallback dummy data...");
        const todayStr = getTodayString();
        
        allEvents = [
            { id: 1, name: "Intro to Machine Learning", department: "Computer Science", date: "2026-05-15", venue: "Lab 3" },
            { id: 2, name: "Robotics Workshop", department: "Mechanical", date: todayStr, venue: "Main Workshop" },
            { id: 3, name: "DSA Revision Session", department: "Computer Science", date: "2026-02-10", venue: "Lecture Hall A" }
        ];
        renderEvents();
    }
}

// Render Data to the screen
function renderEvents() {
    eventsContainer.innerHTML = ''; 
    const todayStr = getTodayString();

    const filteredEvents = allEvents.filter(event => {
        if (currentView === 'upcoming') {
            return event.date >= todayStr;
        } else {
            return event.date < todayStr;
        }
    });

    if (filteredEvents.length === 0) {
        eventsContainer.innerHTML = `<p>No ${currentView} events found.</p>`;
        return;
    }

    // Sort events closest to today
    if (currentView === 'upcoming') {
        filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else {
        filteredEvents.sort((a, b) => new Date(b.date) - new Date(a.date)); // Newest past events first
    }

    filteredEvents.forEach(event => {
        let status = "Upcoming";
        let badgeClass = "status-upcoming";

        if (event.date < todayStr) {
            status = "Completed";
            badgeClass = "status-completed";
        } else if (event.date === todayStr) {
            status = "Happening Today";
            badgeClass = "status-today";
        }

        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <div class="status-badge ${badgeClass}">${status}</div>
            <h3>${event.name}</h3>
            <div class="event-tags">${event.department}</div>
            <div class="event-details">
                <span>📅 <strong>Date:</strong> ${event.date}</span>
                <span>📍 <strong>Venue:</strong> ${event.venue}</span>
            </div>
        `;
        eventsContainer.appendChild(card);
    });
}

// Handle Form Submission
addEventForm.addEventListener('submit', async function(e) {
    e.preventDefault(); 

    const newEvent = {
        id: Date.now(),
        name: document.getElementById('eventName').value,
        department: document.getElementById('department').value,
        date: document.getElementById('eventDate').value,
        venue: document.getElementById('venue').value
    };

    allEvents.push(newEvent);
    alert('Event successfully added! (Local Memory)');
    addEventForm.reset(); 
    
    const todayStr = getTodayString();
    if (newEvent.date < todayStr) {
        btnPast.click();
    } else {
        btnUpcoming.click();
    }
});