const API_URL = "http://localhost:8080/expenses";



   let updateId = null;
// LOAD ALL EXPENSES
window.onload = function () {
    getExpenses();
};


// ADD EXPENSE
function addExpense() {

    const title =
        document.getElementById("title").value;

    const amount =
        document.getElementById("amount").value;

    const category =
        document.getElementById("category").value;

    const date =
        document.getElementById("date").value;


    const expense = {

        title: title,
        amount: amount,
        category: category,
        date: date
    };


    // UPDATE
    if(updateId != null) {

        fetch(`${API_URL}/${updateId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(expense)
        })
        .then(response => response.json())
        .then(data => {

            alert("Expense Updated");

            updateId = null;

            clearFields();

            getExpenses();
        });
    }

    // ADD
    else {

        fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(expense)
        })
        .then(response => response.json())
        .then(data => {

            alert("Expense Added");

            clearFields();

            getExpenses();
        });
    }
}


// GET ALL EXPENSES
function getExpenses() {

    fetch(API_URL)
    .then(response => response.json())
    .then(data => {

        console.log(data);

        const tableBody =
            document.getElementById("expenseTableBody");

        tableBody.innerHTML = "";

        if(Array.isArray(data)) {

            data.forEach(expense => {

                const row = `
                    <tr>
                        <td>${expense.id}</td>
                        <td>${expense.title}</td>
                        <td>${expense.amount}</td>
                        <td>${expense.category}</td>
						
                        <td>${expense.date}</td>
						<td>

						    <button onclick="editExpense(
						        ${expense.id},
						        '${expense.title}',
						        '${expense.amount}',
						        '${expense.category}',
						        '${expense.date}'
						    )">
						        Edit
						    </button>

						    <button onclick="deleteExpense(${expense.id})">
						        Delete
						    </button>

						</td>
                    </tr>
                `;

                tableBody.innerHTML += row;
            });
        }
        else {

            console.log("Backend did not return array");
        }
    })
    .catch(error => {

        console.log(error);
    });
	
	}
	function editExpense(id, title, amount,
	                     category, date) {

	    document.getElementById("title").value =
	        title;

	    document.getElementById("amount").value =
	        amount;

	    document.getElementById("category").value =
	        category;

	    document.getElementById("date").value =
	        date;

	    updateId = id;
	
}

// DELETE EXPENSE
function deleteExpense(id) {

    fetch(`${API_URL}/delete/${id}`, {
        method: "DELETE"
    })
    .then(response => response.text())
    .then(data => {

        alert(data);

        getExpenses();
    })
    .catch(error => {
        console.log(error);
    });
}


// CLEAR INPUT FIELDS
function clearFields() {

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("date").value = "";
}