// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Registration Form Handler
document.getElementById('registerForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    
    if (!name) {
        alert('Please enter your name');
        return;
    }
    
    try {
        // Send registration data to the backend
        const response = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Reset form without showing message
        document.getElementById('registerForm').reset();
    } catch (error) {
        console.error('Registration error:', error);
        alert('Connection error. Make sure the server is running.');
    }
});

// Budgeting calculation
document.getElementById('calculateBtn').addEventListener('click', function() {
    const income = parseFloat(document.getElementById('income').value);
    const expenses = parseFloat(document.getElementById('expenses').value);
    const outputDiv = document.getElementById('savingsOutput');
    
    if (isNaN(income) || isNaN(expenses) || income === '' || expenses === '') {
        outputDiv.classList.remove('show');
        outputDiv.classList.add('error');
        outputDiv.innerText = '⚠️ Please enter valid amounts';
    } else if (income < 0 || expenses < 0) {
        outputDiv.classList.remove('show');
        outputDiv.classList.add('error');
        outputDiv.innerText = '⚠️ Please enter positive amounts';
    } else {
        const savings = income - expenses;
        const savingsPercentage = ((savings / income) * 100).toFixed(1);
        
        outputDiv.classList.remove('error');
        outputDiv.classList.add('show');
        
        if (savings >= 0) {
            outputDiv.innerHTML = `
                <div style="font-size: 1.4rem; margin-bottom: 0.5rem;">✓ Your Monthly Savings</div>
                <div style="font-size: 2.2rem; color: #27ae60; font-weight: bold; margin-bottom: 0.5rem;">₹${savings.toLocaleString('en-IN', {maximumFractionDigits: 2})}</div>
                <div style="font-size: 0.9rem; opacity: 0.8;">That's ${savingsPercentage}% of your income</div>
            `;
        } else {
            outputDiv.classList.add('error');
            outputDiv.innerHTML = `
                <div style="font-size: 1.2rem; margin-bottom: 0.5rem;">⚠️ Warning</div>
                <div style="font-size: 1.4rem; font-weight: bold;">You're overspending by ₹${Math.abs(savings).toLocaleString('en-IN', {maximumFractionDigits: 2})}</div>
                <div style="font-size: 0.9rem; margin-top: 0.5rem;">Consider reducing your expenses</div>
            `;
        }
    }
});

// Input event listeners for real-time validation
document.getElementById('income').addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9.]/g, '');
});

document.getElementById('expenses').addEventListener('input', function() {
    this.value = this.value.replace(/[^0-9.]/g, '');
});

// Helper function to display messages
function showMessage(element, message, type) {
    element.innerText = message;
    element.classList.remove('success', 'error');
    element.classList.add(type);
}
