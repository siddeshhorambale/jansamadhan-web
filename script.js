window.runCounters = function() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const updateCounter = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 50;

            if(count < target){
                counter.innerText = count + Math.ceil((target - count) / speed);
                setTimeout(updateCounter, 40);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
};

// Auto-run if elements exist and aren't explicitly 0 (for dashboard support)
document.addEventListener("DOMContentLoaded", () => {
    if (!document.querySelector('.counter[data-async="true"]')) {
        window.runCounters();
    }
});

// Chart.js
const chartCanvas = document.getElementById('complaintChart');
if (chartCanvas) {
    const ctx = chartCanvas.getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Water', 'Road', 'Waste', 'Electricity'],
            datasets: [{
                data: [400, 500, 350, 250],
                backgroundColor: [
                    '#00bcd4',
                    '#ff5722',
                    '#4caf50',
                    '#ffc107'
                ]
            }]
        },
        options: {
            responsive: true
        }
    });
}
function toggleMenu(){
    document.querySelector(".menu ul").classList.toggle("show");
}
function openDashboard(){
    window.location.href = "dashboard.html";
}
function openRegister(){
    window.location.href = "register.html";
}

// Scroll Animations for Resolution Section
const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target); 
        }
    });
}, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

// DOM is already loaded because script is at the end of body
document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));



