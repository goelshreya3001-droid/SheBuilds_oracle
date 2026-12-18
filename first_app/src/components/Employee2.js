import React from 'react'
import "./Emp.css"

function Employee2() {

    function addUser() {
        let name = document.querySelector("#uname").value;
        document.querySelector("#display").innerText = name;
    }

    return (
        <div>
            Username:
            <input type="text" id="uname" />

            <button onClick={addUser}>ADD USER</button>

            <div id="display" className="d"></div>
        </div>
    )
}

export default Employee2;