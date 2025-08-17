// DOM Elements
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income-total');
const expenseEl = document.getElementById('expense-total');
const transactionForm = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const transactionTypeInput = document.getElementById('transaction-type');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const transactionList = document.getElementById('transaction-list');
const filterCategory = document.getElementById('filter-category');
const filterType = document.getElementById('filter-type');
const dateRange = document.getElementById('date-range');
const expenseChart = document.getElementById('expense-chart');

// Set default date to today
dateInput.valueAsDate = new Date();

// Transaction Class
class Transaction {
    constructor(id, description, amount, type, category, date) {
        this.id = id;
        this.description = description;
        this.amount = amount;
        this.type = type; // 'income' or 'expense'
        this.category = category;
        this.date = date;
    }
}

// UI Class
class UI {
    static displayTransactions(transactions) {
        transactionList.innerHTML = '';
        
        if (transactions.length === 0) {
            const emptyMessage = document.createElement('p');
            emptyMessage.textContent = 'No transactions found.';
            emptyMessage.style.textAlign = 'center';
            emptyMessage.style.padding = '20px';
            emptyMessage.style.color = '#777';
            transactionList.appendChild(emptyMessage);
            return;
        }
        
        transactions.forEach(transaction => UI.addTransactionToList(transaction));
        UI.updateBalance(transactions);
        UI.updateChart(transactions);
    }
    
    static addTransactionToList(transaction) {
        const listItem = document.createElement('li');
        listItem.classList.add(transaction.type);
        
        // Format date
        const transactionDate = new Date(transaction.date);
        const formattedDate = transactionDate.toLocaleDateString();
        
        // Format amount
        const formattedAmount = parseFloat(transaction.amount).toFixed(2);
        
        // Get category icon
        const categoryIcon = UI.getCategoryIcon(transaction.category);
        
        listItem.innerHTML = `
            <div class="transaction-details">
                <strong>${transaction.description}</strong>
                <div class="transaction-meta">
                    <span class="transaction-date"><i class="fas fa-calendar"></i> ${formattedDate}</span>
                    <span class="transaction-category"><i class="${categoryIcon}"></i> ${UI.formatCategory(transaction.category)}</span>
                </div>
            </div>
            <div class="transaction-amount ${transaction.type === 'income' ? 'income-amount' : 'expense-amount'}">
                ${transaction.type === 'income' ? '+' : '-'}$${formattedAmount}
                <button class="delete-btn" data-id="${transaction.id}"><i class="fas fa-trash"></i></button>
            </div>
        `;
        
        transactionList.appendChild(listItem);
    }
    
    static updateBalance(transactions) {
        const amounts = transactions.map(transaction => {
            return transaction.type === 'income' 
                ? parseFloat(transaction.amount) 
                : -parseFloat(transaction.amount);
        });
        
        // Calculate total balance
        const total = amounts.reduce((acc, amount) => acc + amount, 0).toFixed(2);
        
        // Calculate income
        const income = transactions
            .filter(transaction => transaction.type === 'income')
            .reduce((acc, transaction) => acc + parseFloat(transaction.amount), 0)
            .toFixed(2);
        
        // Calculate expense
        const expense = transactions
            .filter(transaction => transaction.type === 'expense')
            .reduce((acc, transaction) => acc + parseFloat(transaction.amount), 0)
            .toFixed(2);
        
        // Update UI
        balanceEl.textContent = `$${total}`;
        incomeEl.textContent = `$${income}`;
        expenseEl.textContent = `$${expense}`;
    }
    
    static updateChart(transactions) {
        // Get expense transactions only
        const expenseTransactions = transactions.filter(transaction => transaction.type === 'expense');
        
        // Group by category
        const categoryTotals = {};
        expenseTransactions.forEach(transaction => {
            if (categoryTotals[transaction.category]) {
                categoryTotals[transaction.category] += parseFloat(transaction.amount);
            } else {
                categoryTotals[transaction.category] = parseFloat(transaction.amount);
            }
        });
        
        // Prepare data for chart
        const categories = Object.keys(categoryTotals).map(category => UI.formatCategory(category));
        const amounts = Object.values(categoryTotals);
        const backgroundColors = Object.keys(categoryTotals).map(category => UI.getCategoryColor(category));
        
        // Destroy previous chart if exists
        if (window.expenseChartInstance) {
            window.expenseChartInstance.destroy();
        }
        
        // Create chart if we have expense data
        if (expenseTransactions.length > 0) {
            window.expenseChartInstance = new Chart(expenseChart, {
                type: 'doughnut',
                data: {
                    labels: categories,
                    datasets: [{
                        data: amounts,
                        backgroundColor: backgroundColors,
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right'
                        },
                        title: {
                            display: true,
                            text: 'Expenses by Category'
                        }
                    }
                }
            });
        } else {
            // Display a message if no expense data
            const ctx = expenseChart.getContext('2d');
            ctx.clearRect(0, 0, expenseChart.width, expenseChart.height);
            ctx.font = '16px Arial';
            ctx.fillStyle = '#777';
            ctx.textAlign = 'center';
            ctx.fillText('No expense data to display', expenseChart.width / 2, expenseChart.height / 2);
        }
    }
    
    static clearFields() {
        descriptionInput.value = '';
        amountInput.value = '';
        transactionTypeInput.value = 'expense';
        categoryInput.value = 'food';
        dateInput.valueAsDate = new Date();
    }
    
    static showAlert(message, className) {
        const div = document.createElement('div');
        div.className = `alert ${className}`;
        div.appendChild(document.createTextNode(message));
        
        const container = document.querySelector('.transaction-container');
        const form = document.querySelector('#transaction-form');
        
        container.insertBefore(div, form);
        
        // Remove after 3 seconds
        setTimeout(() => document.querySelector('.alert').remove(), 3000);
    }
    
    static formatCategory(category) {
        const categories = {
            'food': 'Food & Dining',
            'transportation': 'Transportation',
            'utilities': 'Utilities',
            'entertainment': 'Entertainment',
            'shopping': 'Shopping',
            'health': 'Health',
            'housing': 'Housing',
            'salary': 'Salary',
            'other': 'Other'
        };
        
        return categories[category] || category;
    }
    
    static getCategoryIcon(category) {
        const icons = {
            'food': 'fas fa-utensils',
            'transportation': 'fas fa-car',
            'utilities': 'fas fa-bolt',
            'entertainment': 'fas fa-film',
            'shopping': 'fas fa-shopping-bag',
            'health': 'fas fa-heartbeat',
            'housing': 'fas fa-home',
            'salary': 'fas fa-money-check-alt',
            'other': 'fas fa-question-circle'
        };
        
        return icons[category] || 'fas fa-question-circle';
    }
    
    static getCategoryColor(category) {
        const colors = {
            'food': '#FF5733',
            'transportation': '#33A8FF',
            'utilities': '#FFD133',
            'entertainment': '#9C33FF',
            'shopping': '#FF33E9',
            'health': '#33FF57',
            'housing': '#FF8C33',
            'salary': '#33FFC7',
            'other': '#B5B5B5'
        };
        
        return colors[category] || '#B5B5B5';
    }
}

// Storage Class
class Storage {
    static getTransactions() {
        let transactions;
        if (localStorage.getItem('transactions') === null) {
            transactions = [];
        } else {
            transactions = JSON.parse(localStorage.getItem('transactions'));
        }
        
        return transactions;
    }
    
    static addTransaction(transaction) {
        const transactions = Storage.getTransactions();
        transactions.push(transaction);
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }
    
    static removeTransaction(id) {
        const transactions = Storage.getTransactions();
        const updatedTransactions = transactions.filter(transaction => transaction.id !== id);
        localStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    }
}

// Filter Class
class Filter {
    static applyFilters() {
        const categoryFilter = filterCategory.value;
        const typeFilter = filterType.value;
        const dateRangeFilter = dateRange.value;
        
        let transactions = Storage.getTransactions();
        
        // Filter by category
        if (categoryFilter !== 'all') {
            transactions = transactions.filter(transaction => transaction.category === categoryFilter);
        }
        
        // Filter by type
        if (typeFilter !== 'all') {
            transactions = transactions.filter(transaction => transaction.type === typeFilter);
        }
        
        // Filter by date range
        if (dateRangeFilter !== 'all') {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (dateRangeFilter === 'today') {
                transactions = transactions.filter(transaction => {
                    const transactionDate = new Date(transaction.date);
                    return transactionDate.toDateString() === today.toDateString();
                });
            } else if (dateRangeFilter === 'week') {
                const weekStart = new Date(today);
                weekStart.setDate(today.getDate() - today.getDay());
                
                transactions = transactions.filter(transaction => {
                    const transactionDate = new Date(transaction.date);
                    return transactionDate >= weekStart;
                });
            } else if (dateRangeFilter === 'month') {
                const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
                
                transactions = transactions.filter(transaction => {
                    const transactionDate = new Date(transaction.date);
                    return transactionDate >= monthStart;
                });
            }
        }
        
        // Sort transactions by date (newest first)
        transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        return transactions;
    }
}

// Event: Display Transactions
document.addEventListener('DOMContentLoaded', () => {
    // Apply default filters and display transactions
    const filteredTransactions = Filter.applyFilters();
    UI.displayTransactions(filteredTransactions);
});

// Event: Add Transaction
transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const description = descriptionInput.value.trim();
    const amount = amountInput.value;
    const type = transactionTypeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;
    
    // Validate
    if (description === '' || amount === '' || date === '') {
        UI.showAlert('Please fill in all fields', 'error');
        return;
    }
    
    if (parseFloat(amount) <= 0) {
        UI.showAlert('Amount must be greater than zero', 'error');
        return;
    }
    
    // Create transaction
    const id = Date.now().toString();
    const transaction = new Transaction(id, description, amount, type, category, date);
    
    // Add to UI
    UI.addTransactionToList(transaction);
    
    // Add to storage
    Storage.addTransaction(transaction);
    
    // Update balance
    const filteredTransactions = Filter.applyFilters();
    UI.updateBalance(filteredTransactions);
    UI.updateChart(filteredTransactions);
    
    // Clear fields
    UI.clearFields();
    
    // Show success message
    UI.showAlert('Transaction added successfully', 'success');
});

// Event: Remove Transaction
transactionList.addEventListener('click', (e) => {
    if (e.target.classList.contains('fa-trash') || e.target.classList.contains('delete-btn')) {
        // Get the transaction ID
        const btn = e.target.classList.contains('delete-btn') ? e.target : e.target.parentElement;
        const id = btn.dataset.id;
        
        // Remove from UI
        btn.closest('li').remove();
        
        // Remove from storage
        Storage.removeTransaction(id);
        
        // Update balance
        const filteredTransactions = Filter.applyFilters();
        UI.updateBalance(filteredTransactions);
        UI.updateChart(filteredTransactions);
        
        // Show success message
        UI.showAlert('Transaction removed successfully', 'success');
    }
});

// Event: Filter Change
filterCategory.addEventListener('change', () => {
    const filteredTransactions = Filter.applyFilters();
    UI.displayTransactions(filteredTransactions);
});

filterType.addEventListener('change', () => {
    const filteredTransactions = Filter.applyFilters();
    UI.displayTransactions(filteredTransactions);
});

dateRange.addEventListener('change', () => {
    const filteredTransactions = Filter.applyFilters();
    UI.displayTransactions(filteredTransactions);
});

// Add CSS for alerts
const style = document.createElement('style');
style.textContent = `
    .alert {
        padding: 10px;
        margin-bottom: 15px;
        border-radius: 5px;
    }
    
    .error {
        background-color: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
    }
    
    .success {
        background-color: #d4edda;
        color: #155724;
        border: 1px solid #c3e6cb;
    }
`;

document.head.appendChild(style);