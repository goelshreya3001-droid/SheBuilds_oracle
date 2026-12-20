
let income = 0;
let expense = 0;
let trasactionList = [];


function loadTransactions() {
    let savedData = localStorage.getItem("transactions");
    trasactionList = savedData ? JSON.parse(savedData) : [];

    income = 0;
    expense = 0;

    trasactionList.forEach((transaction) => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    updateSummary();
}

// Update summary cards
function updateSummary() {
    let balance = income - expense;

    document.getElementById("ti").innerText = income + " Rs";
    document.getElementById("te").innerText = expense + " Rs";
    document.getElementById("b").innerText = balance + " Rs";
}

// Add transaction
function addTransaction() {
    let desc = document.getElementById("desc").value.trim();
    let amountValue = document.getElementById("amnt").value;
    let amount = Number(amountValue);
    let category = document.getElementById("category").value;
    let type = document.querySelector('input[name="type"]:checked');
    let date = document.getElementById("date").value;

    // Validation
    if (
        desc === "" ||
        amountValue.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        category === "" ||
        type === null ||
        date === ""
    ) {
        alert("Please fill all details correctly. Amount must be positive.");
        return;
    }

    let transaction = {
        desc: desc,
        amount: amount,
        type: type.value,
        category: category,
        date: date
    };

    trasactionList.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(trasactionList));

    if (type.value === "income") {
        income += amount;
    } else {
        expense += amount;
    }

    updateSummary();

    document.getElementById("desc").value = "";
    document.getElementById("amnt").value = "";
    document.getElementById("date").value = "";
    type.checked = false;

    displayTransactions();
}

// Display transactions and apply filter
function displayTransactions() {
    let table = document.getElementById("transTable");
    let filter = document.getElementById("filterType");

    table.innerHTML = "";

    let selectedType = filter ? filter.value : "all";

    let filteredTransactions = trasactionList
        .map((transaction, index) => ({ transaction, index }))
        .filter((item) => {
            return selectedType === "all" ||
                item.transaction.type === selectedType;
        });

    // Empty state
    if (filteredTransactions.length === 0) {
        let row = document.createElement("tr");
        let cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = trasactionList.length === 0
            ? "No transactions yet. Add your first transaction!"
            : "No transactions found for this filter.";

        row.appendChild(cell);
        table.appendChild(row);
    }

    filteredTransactions.forEach((item) => {
        let transaction = item.transaction;
        let index = item.index;

        let row = document.createElement("tr");
        row.className = transaction.type;

        let values = [
            transaction.desc,
            transaction.amount,
            transaction.type,
            transaction.category,
            transaction.date
        ];

        values.forEach((value) => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actionCell = document.createElement("td");
        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", function () {
            if (trasactionList[index].type === "income") {
                income -= trasactionList[index].amount;
            } else {
                expense -= trasactionList[index].amount;
            }

            trasactionList.splice(index, 1);

            localStorage.setItem(
                "transactions",
                JSON.stringify(trasactionList)
            );

            updateSummary();
            displayTransactions();
        });

        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);
        table.appendChild(row);
    });

    
    document.getElementById("transactionList").textContent =
        JSON.stringify(trasactionList, null, 2);
}


function exportCSV() {
    if (trasactionList.length === 0) {
        alert("No transactions to export!");
        return;
    }

    let csv = "Description,Amount,Type,Category,Date\n";

    trasactionList.forEach((transaction) => {
        let values = [
            transaction.desc,
            transaction.amount,
            transaction.type,
            transaction.category,
            transaction.date
        ];

        let escapedValues = values.map((value) => {
            return `"${String(value).replace(/"/g, '""')}"`;
        });

        csv += escapedValues.join(",") + "\n";
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");
    link.href = url;
    link.download = "transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
}

let filterDropdown = document.getElementById("filterType");

if (filterDropdown) {
    filterDropdown.addEventListener("change", displayTransactions);
}


loadTransactions();
displayTransactions();

// Load saved theme
function loadTheme() {
    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        document.getElementById("themeBtn").innerText = "☀️ Light Mode";
    }
}

// Toggle theme
function toggleTheme() {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        document.getElementById("themeBtn").innerText = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        document.getElementById("themeBtn").innerText = "🌙 Dark Mode";
    }
}

loadTheme();
