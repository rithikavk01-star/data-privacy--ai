// script.js

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const savedDataContainer = document.getElementById('savedDataContainer');

    // Run this logic to display items and handle form submission if we are on the explicit Contact Form Page
    if (contactForm && savedDataContainer) {
        
        // Initial load of existing entries
        displaySavedEntries();

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('name').value.trim();
            const remedyInput = document.getElementById('remedy').value.trim();

            if (nameInput === '' || remedyInput === '') {
                alert('Both fields are required.');
                return;
            }

            const newEntry = {
                id: Date.now(),
                name: nameInput,
                remedy: remedyInput,
                date: new Date().toLocaleString()
            };

            let entries = [];
            const existingEntries = localStorage.getItem('healthcareData');
            if (existingEntries) {
                entries = JSON.parse(existingEntries);
            }

            entries.push(newEntry);
            localStorage.setItem('healthcareData', JSON.stringify(entries));

            contactForm.reset();
            displaySavedEntries();
        });
    }

    function displaySavedEntries() {
        savedDataContainer.innerHTML = '';

        const existingEntries = localStorage.getItem('healthcareData');
        if (existingEntries) {
            const entries = JSON.parse(existingEntries);

            if (entries.length === 0) {
                savedDataContainer.innerHTML = '<p style="color: var(--text-muted);">No data saved yet. Fill out the form above!</p>';
                return;
            }

            // Show newest records at the top
            entries.reverse().forEach(entry => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'saved-item';
                itemDiv.innerHTML = `
                    <h4 style="margin-bottom: 0.5rem; color: #fff;">Name: ${entry.name}</h4>
                    <p style="margin-bottom: 0.5rem; color: var(--text-muted);"><strong>Remedy:</strong> ${entry.remedy}</p>
                    <small style="color: var(--text-muted); font-size: 0.8rem;">Submitted: ${entry.date}</small>
                `;
                savedDataContainer.appendChild(itemDiv);
            });
        } else {
            savedDataContainer.innerHTML = '<p style="color: var(--text-muted);">No records found. Submit your first entry!</p>';
        }
    }
});
