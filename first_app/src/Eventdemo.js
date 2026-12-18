import React,{useState} from 'react'

function Eventdemo() {
    const [btnTxt,setBtnTxt]=useState("clickMe")
    function clickMe(name){
        alert("Hello"+name);
        setBtnTxt("Buuton Clicked")
    }
  return (
    <div>
      <button onClick={()=>{
        clickMe("Shreya")
      }}>{btnTxt}</button>
    </div>
  )
}

export default Eventdemo
