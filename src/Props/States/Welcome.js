import React, { Component } from 'react'

export class Welcome extends Component {
    state={
        count:<h1>Welcome Usename</h1>
    }
    handleAdd=()=>{
        this.setState ({count: this.state.count=<h1>Welcome Kavipriya</h1>})
    }
  render() {
    return (
      <div>
        <center>
            {this.state.count}
            <button onClick={this.handleAdd}>Update</button>
        </center>
      </div>
    )
  }
}

export default Welcome
