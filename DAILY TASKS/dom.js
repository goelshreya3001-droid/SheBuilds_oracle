
let Employee = [];
let editIndex = -1;

let btn = document.getElementById("btn");

btn.addEventListener("click", addEmployee);

function addEmployee() {

    let empid = document.getElementById("empid").value;
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let course = document.getElementById("course").value;

    if (empid === "" || name === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let employee = {
        empid: empid,
        name: name,
        email: email,
        qualification: course
    };

    if (editIndex === -1) {
        Employee.push(employee);
    } else {
        Employee[editIndex] = employee;
        editIndex = -1;
        btn.lastElementChild.textContent = "Add Employee";
    }

    displayEmployees();

    document.getElementById("empid").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}


function displayEmployees() {

    document.getElementById("employeeData").textContent =
        JSON.stringify(Employee, null, 2);

    let table = document.getElementById("employeeTable");

    table.innerHTML = "";

    Employee.forEach((employee, index) => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.empid}</td>
            <td>${employee.name}</td>
            <td>${employee.email}</td>
            <td>${employee.qualification}</td>
            <td>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </td>
        `;

        row.querySelector(".edit").addEventListener("click", function() {

            document.getElementById("empid").value = employee.empid;
            document.getElementById("name").value = employee.name;
            document.getElementById("email").value = employee.email;
            document.getElementById("course").value = employee.qualification;

            editIndex = index;

            btn.lastElementChild.textContent = "Update Employee";
        });

        row.querySelector(".delete").addEventListener("click", function() {

            Employee.splice(index, 1);

            displayEmployees();
        });

       row.querySelector(".delete").addEventListener("click", function() {

            Employee.splice(index, 1);

            displayEmployees();
        });
    });
}
