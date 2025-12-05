import React, { Component } from 'react'

export class Task3 extends Component {
    state={
        count:<h1>Welcome Kavipriya</h1>
    }
    handleAdd=()=>{
        this.setState({count: this.state.count=<h1>
            <u1>
                <li>Tamil:90</li>
                <li>English:95</li>
                <li>Maths:90</li>
                <li>Science:97</li>
            </u1>
        </h1>})
    }
  render() {
    return (
      <div>
        <center>
            {this.state.count}
          
            <button onClick={this.handleAdd}>view result</button>
        </center>
      </div>
    )
  }
}

export default Task3