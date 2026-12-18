import React, { useState } from 'react'
import "./Emp.css"
function Employee() {
    const [uname,setUname]=useState(" ");
       const [user, setUser] = useState("");
    function handleEvent(e){
        setUname(e.target.value);
    }
    function addUser(){
        setUser(uname);
    }
  return (
    <div>
      Username:
      <input type="text" name="uname" onChange={handleEvent}/>
      <button onClick={addUser}>ADD USER</button>
      <div className="d">{user}</div>
    </div>
  )
}

export default Employee
