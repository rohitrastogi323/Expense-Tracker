let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const incomeForm = document.getElementById('incomeForm');
const expenseForm = document.getElementById('expenseForm');
const errorMessage = document.getElementById('errorMessage');
const transactionsList = document.getElementById('transactionsList');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpensesEl = document.getElementById('totalExpenses');
const netBalanceEl = document.getElementById('netBalance');

function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.style.display = 'block';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 3000);
}

function calculateTotals() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const expenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);
    const net = income - expenses;

totalIncomeEl.textContent = `₹${income.toFixed(2)}`;
totalExpensesEl.textContent = `₹${expenses.toFixed(2)}`;
netBalanceEl.textContent = `₹${net.toFixed(2)}`;
    netBalanceEl.parentElement.className = net >= 0 ? 'summary-item net' : 'summary-item net negative';
}

function renderTransactions() {
    transactionsList.innerHTML = '';
    transactions.forEach((transaction, index) => {
        const div = document.createElement('div');
        div.className = `transaction ${transaction.type}`;
        div.innerHTML = `
            <div class="transaction-info">
                <strong>${transaction.desc}</strong>
                <small>${new Date(transaction.date).toLocaleDateString()}</small>
                <span class="category">${transaction.category}</span>
            </div>
<div class="amount">₹${parseFloat(transaction.amount).toFixed(2)}</div>
            <button class="delete-btn" onclick="deleteTransaction(${index})">🗑️ Delete</button>
        `;
        transactionsList.appendChild(div);
    });
}

function deleteTransaction(index) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        transactions.splice(index, 1);
        saveTransactions();
        renderTransactions();
        calculateTotals();
    }
}

function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function addTransaction(type) {
    const date = document.getElementById(type === 'income' ? 'incomeDate' : 'expenseDate').value;
    const desc = document.getElementById(type === 'income' ? 'incomeDesc' : 'expenseDesc').value;
    const category = document.getElementById(type === 'income' ? 'incomeCategory' : 'expenseCategory').value;
    const amount = parseFloat(document.getElementById(type === 'income' ? 'incomeAmount' : 'expenseAmount').value);

    // Validation
    if (!date || !desc || !category || isNaN(amount) || amount <= 0) {
        showError('Please fill all fields with valid data (amount > 0).');
        return;
    }

    transactions.push({ type, date, desc, category, amount });
    saveTransactions();
    renderTransactions();
    calculateTotals();

    // Reset form
    document.getElementById(type === 'income' ? 'incomeForm' : 'expenseForm').reset();
}

// Event listeners
incomeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTransaction('income');
});

expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTransaction('expense');
});

// Initial render
renderTransactions();
calculateTotals();

