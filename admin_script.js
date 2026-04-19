import { client } from './insforge.js';

// 1. DATE DISPLAY
document.getElementById('current-date').innerText = new Date().toDateString();

// 2. TAB SWITCHING LOGIC
window.switchTab = function(tabId, element) {
    // Hide all sections
    document.querySelectorAll('.tab-content').forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    document.getElementById(tabId).style.display = 'block';

    // Update active menu styling
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');
}

// 3. SMART KEYWORD DETECTION (AI FEEL)
const descInput = document.getElementById('descInput');
const aiBadge = document.getElementById('ai-badge');

descInput.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();
    const urgentWords = ['urgent', 'emergency', 'danger', 'fire', 'leak', 'accident', 'immediate'];
    
    if (text.length === 0) {
        aiBadge.style.display = 'none';
        return;
    }

    aiBadge.style.display = 'inline-block';

    if (urgentWords.some(word => text.includes(word))) {
        aiBadge.innerText = "🚨 High Priority Detected - Expedited Resolution";
        aiBadge.style.backgroundColor = "#fee2e2";
        aiBadge.style.color = "#991b1b";
    } else {
        aiBadge.innerText = "✨ AI Analysis: Standard Priority";
        aiBadge.style.backgroundColor = "#f1f5f9";
        aiBadge.style.color = "#475569";
    }
});

// 4. CHART.JS INITIALIZATION
const ctx = document.getElementById('analyticsChart').getContext('2d');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Complaints Resolved',
            data: [400, 550, 480, 700, 850, 894],
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top' }
        }
    }
});

// 5. FORM SUBMISSION
window.handleFormSubmit = function() {
    const id = "TICKET-" + Math.floor(Math.random() * 900000);
    alert(`Complaint Successfully Logged!\nRef ID: ${id}\nOur team will review this within 24 hours.`);
    location.reload(); // Reset for demo
}

// 6. DASHBOARD STATS INITIALIZATION
async function initDashboard() {
    const { data: complaints, error } = await client.from('complaints').select('id, status');
    if (error || !complaints) return;

    let activeGrievances = complaints.length;
    let resolved = 0;
    let pending = 0;

    complaints.forEach(c => {
        if(c.status === 'Resolved') resolved++;
        else pending++;
    });

    const statCards = document.querySelectorAll('.stat-card p.number');
    if (statCards.length >= 3) {
        statCards[0].innerText = activeGrievances.toLocaleString();
        statCards[1].innerText = resolved.toLocaleString();
        statCards[2].innerText = pending.toLocaleString();
    }
}
initDashboard();
