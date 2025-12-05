import React, { Component } from 'react'

export class Task4 extends Component {
    constructor(props){
        super(props);
        this.state={
          count:0
        }
    }
    handleIn=()=>{
         this.setState({count:this.state.count+1})
    }
    handleOut=()=>{
        this.setState({count:this.state.count-1})
   }
    componentDidMount(){
      console.log("comonentDidMount>>>>>>>>")
    }
    componentDidUpdate(){
      console.log("comonentDidUpdate>>>>>>>>")
    }
  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <button onClick={this.handleIn}>Increment</button>
        <button onClick={this.handleOut}>Decrement</button>
      </div>
    )
  }
}

export default Task4
