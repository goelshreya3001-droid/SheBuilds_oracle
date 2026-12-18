import React,{useEffect, useState}from 'react'

function Counter() {
    const [count,setCount]=useState(0);
    useEffect(()=>{
        document.title="Count:"+count;
    },[count])
    function increment(){
        setCount(count+1);
    }
    function decrement(){
        setCount(count-1);
    }
  return (
    <div>
      <h2>Count:{count}</h2>
      <br></br>
      <button onClick={increment}>Increase</button>
      <br></br> 
      <button onClick={decrement}>Decrease</button>
    </div>
  )
}

export default Counter;
