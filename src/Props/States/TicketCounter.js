import React, { Component } from 'react'
export class TicketCounter extends Component {
    state={
        count:0
    }
    handleAdd=()=>{
        this.setState({count:this.state.count+1})
    }
    handleSub=()=>{
        this.setState({count:this.state.count-1})

    }

  render() {
    return (
      <div>
        <center>
        <h1>TicketCounter</h1>
        <button onClick={this.handleAdd}>update</button> 
        <show value={this.state.count}></show>
         <h1>{this.state.count}</h1>
        <button onClick={this.handleSub}>update</button> 
      </center>
      </div>
    )
  }
}
export default TicketCounter