import React, { Component } from 'react'

export default class Counterwithclass extends Component {
    constructor(){
        super();
        this.state={counter:0,message:"Welcome"};
        
    }
    componentDidMount(){
        document.title="Count :"+" "+ this.state.counter+" "+"times";
    }
    componentDidUpdate(){
        document.title="Count:"+"   "+this.state.counter+" "+"times";
    }
    increase(){
        this.setState({counter:this.state.counter+1})
    }
    decrease(){
        this.setState({counter:this.state.counter-1})
    }
    render() {
    return (
      <div>
        <h2>Count:{this.state.counter}</h2>
        <button onClick={()=>this.increase()}>Increase</button>
        <button onClick={()=>this.decrease()}>Decrease</button>
      </div>
    )
  }
}
