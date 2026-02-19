// 1. Grab all HTML elements
const expenseForm = document.getElementById('expense-form');
const expenseInput = document.getElementById('expense-input');
const amountInput = document.getElementById('amount-input');
const categoryInput = document.getElementById('category-input');
const transactionList = document.getElementById('transaction-list');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const balanceEl = document.getElementById('balance');

let transactions = [];

// 2. Form submission
expenseForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const description = expenseInput.value.trim();
    const amount = +amountInput.value;
    const category = categoryInput.value;
    
    if(description === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter valid description and amount!');
        return;
    }
    
    // Create transaction object
    const transaction = {
        id: Date.now(),
        description: description,
        amount: category === 'Income' ? amount : -amount,  // Income +, Expense -
        category: category
    };
    
    transactions.push(transaction);
    
    // Clear form
    expenseInput.value = '';
    amountInput.value = '';
    categoryInput.value = 'Expense';
    
    updateDisplay();
});

// 3. Calculate totals
function calculateTotals() {
    const income = transactions
        .filter(item => item.amount > 0)
        .reduce((total, item) => total + item.amount, 0);
    
    const expense = transactions
        .filter(item => item.amount < 0)
        .reduce((total, item) => total + item.amount, 0) * -1;
    
    const balance = income - expense;
    
    return { income, expense, balance };
}

// 4. Update everything (summary + table)
function updateDisplay() {
    // Update summary
    const { income, expense, balance } = calculateTotals();
    totalIncomeEl.textContent = income.toFixed(0);
    totalExpenseEl.textContent = expense.toFixed(0);
    balanceEl.textContent = balance.toFixed(0);
    
    // Update transaction table
    displayTransactions();
}

// 5. Display transactions in table
function displayTransactions() {
    transactionList.innerHTML = '';  // Clear table
    
    transactions.forEach(function(transaction) {
        const row = document.createElement('tr');
        
        const amountClass = transaction.amount > 0 ? 'income' : 'expense';
        const formattedAmount = Math.abs(transaction.amount).toFixed(0);
        
        row.innerHTML = `
            <td>${transaction.description}</td>
            <td>${transaction.category}</td>
            <td class="${amountClass}">₹${formattedAmount}</td>
            <td><button class="delete-btn" onclick="deleteTransaction(${transaction.id})">Delete</button></td>
        `;
        
        transactionList.appendChild(row);
    });
}

// 6. Delete function (global for onclick)
function deleteTransaction(id) {
    transactions = transactions.filter(item => item.id !== id);
    updateDisplay();
}

// 7. Clear All function (for onclick)
function clearAll() {
    if(confirm('Clear all transactions?')) {
        transactions = [];
        updateDisplay();
    }
}

// 8. Load on page start
updateDisplay();

