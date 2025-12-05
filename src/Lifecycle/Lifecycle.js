import React, { Component } from 'react'

export class Lifecycle extends Component {
    constructor(props){
        super(props);
        this.state={
          count:0
        }
    }
    handleIn=()=>{
         this.setState({count:this.state.count+1})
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
        <button onClick={this.handleIn}>update</button>
      </div>
    )
  }
}

export default Lifecycle
