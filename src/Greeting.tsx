import React from 'react';

// Define the expected props using an interface
interface GreetingProps {
  name: string; // 'name' must be a string
}

// Convert to TypeScript by specifying prop types
const Greeting: React.FC<GreetingProps> = ({ name }) => { 
  return <div>Hello, {name}!</div>;
};

export default Greeting;