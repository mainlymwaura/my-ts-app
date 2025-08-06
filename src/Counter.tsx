import React, { Component } from 'react';

// Define the props (empty in this case, but can extend later)
interface CounterProps {}  

// Define the state structure
interface CounterState {
  count: number; // 'count' must be a number
}

// Convert to TypeScript by extending Component with prop and state types
class Counter extends Component<CounterProps, CounterState> {
  // Initialize state with correct typing
  state: CounterState = {
    count: 0
  };

  // Type the method (returns void)
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;