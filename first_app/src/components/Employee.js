
import React, { useState } from 'react'
import "./Emp.css"

function Employee() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [dept, setDept] = useState("");

    const [users, setUsers] = useState([]);

    function addUser() {
        const emp = {
            name: name,
            email: email,
            dept: dept
        };

        setUsers([...users, emp]);

        setName("");
        setEmail("");
        setDept("");
    }

    return (
        <div>
            Name:
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            Email:
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            Department:
            <input
                type="text"
                value={dept}
                onChange={(e) => setDept(e.target.value)}
            />

            <button onClick={addUser}>ADD USER</button>

            <div className="d">
                {users.map((user, index) => (
                    <div key={index}>
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>
                        <p>Department: {user.dept}</p>
                        <hr />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Employee;
