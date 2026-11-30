let transactions = [];

const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid transaction details.");
        return;
    }

    transactions.push({
        description: description,
        amount: amount,
        type: type
    });

    updateDashboard();
    form.reset();
});

function updateDashboard() {
    let income = 0;
    let expense = 0;

    const list = document.getElementById("transaction-list");
    list.innerHTML = "";

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const item = document.createElement("li");
        item.textContent =
            `${transaction.description} - ₹${transaction.amount.toFixed(2)} (${transaction.type})`;

        list.appendChild(item);
    });

    document.getElementById("income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("expense").textContent =
        "₹" + expense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + (income - expense).toFixed(2);
}