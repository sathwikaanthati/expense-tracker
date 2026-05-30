let expenses = [];

function addExpense() {
    const name = document.getElementById('expenseName').value;
    const amount = document.getElementById('expenseAmount').value;

    if (!name || !amount) {
        alert('Please fill in both fields!');
        return;
    }

    expenses.push({ name: name, amount: parseFloat(amount) });

    document.getElementById('expenseName').value = '';
    document.getElementById('expenseAmount').value = '';

    displayExpenses();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    displayExpenses();
}

function displayExpenses() {
    const list = document.getElementById('expenseList');
    const totalDisplay = document.getElementById('total');

    list.innerHTML = '';
    let total = 0;

    expenses.forEach(function(expense, index) {
        total += expense.amount;
        list.innerHTML += `
            <li>
                <span>${expense.name}</span>
                <span>₹${expense.amount}</span>
                <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
            </li>
        `;
    });

    totalDisplay.textContent = total;
}