import React, { Component } from 'react';

class Counter extends Component {
  constructor(props) {
    super(props);
    
    this.state = {
      count: 0
    };
  }

  increment = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  };
  decrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1
    }));
  };

  render() {
    return (
      <div>
        <center>

        <button onClick={this.increment}>Liked</button>
        <h1>{this.state.count}</h1>
        <button onClick={this.decrement}>Unliked</button>
        </center>
      </div>
    );
  }
}
export default Counter;

