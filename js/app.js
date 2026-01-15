// ATIS - Air Traffic Information System
// Main Application JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupSearch();
    setupFlightCards();
    initializeFlightData();
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Smooth scroll to section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('flightSearch');
    const searchBtn = document.getElementById('searchBtn');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);

        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

function performSearch() {
    const searchInput = document.getElementById('flightSearch');
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (!searchTerm) {
        alert('Please enter a flight number or destination to search');
        return;
    }

    const flightCards = document.querySelectorAll('.flight-card');
    let foundCount = 0;

    flightCards.forEach(card => {
        const flightNumber = card.querySelector('.flight-number').textContent.toLowerCase();
        const origin = card.querySelector('.origin').textContent.toLowerCase();
        const destination = card.querySelector('.destination').textContent.toLowerCase();

        if (flightNumber.includes(searchTerm) ||
            origin.includes(searchTerm) ||
            destination.includes(searchTerm)) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease-in';
            foundCount++;
        } else {
            card.style.display = 'none';
        }
    });

    if (foundCount === 0) {
        alert(`No flights found matching "${searchTerm}"`);
        // Reset display
        flightCards.forEach(card => {
            card.style.display = 'block';
        });
    }
}

// Flight card interactions
function setupFlightCards() {
    const flightCards = document.querySelectorAll('.flight-card');

    flightCards.forEach(card => {
        card.addEventListener('click', function() {
            const flightNumber = this.querySelector('.flight-number').textContent;
            const origin = this.querySelector('.origin').textContent;
            const destination = this.querySelector('.destination').textContent;
            const status = this.querySelector('.status').textContent;

            showFlightDetails(flightNumber, origin, destination, status);
        });
    });
}

function showFlightDetails(flightNumber, origin, destination, status) {
    const details = `
Flight Details:
--------------
Flight: ${flightNumber}
Route: ${origin} → ${destination}
Status: ${status}

Click OK to view more details (feature coming soon)
    `;

    alert(details);
}

// Initialize flight data (simulated)
function initializeFlightData() {
    // This would typically fetch real flight data from an API
    console.log('ATIS initialized');
    console.log('Flight data loaded');

    // Simulate real-time updates
    simulateStatusUpdates();
}

function simulateStatusUpdates() {
    // Simulate flight status updates every 30 seconds
    setInterval(() => {
        updateFlightStatuses();
    }, 30000);
}

function updateFlightStatuses() {
    console.log('Checking for flight status updates...');
    // In a real application, this would fetch updated data from an API
}

// Utility function to format time
function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeApp,
        performSearch,
        formatTime
    };
}
