import React from 'react'; 
import Greeting from './Greeting'; 
import Counter from './Counter';


export default function App() {
  return (
    <div>
      <Greeting name="TypeScript" />   Works!  
      {/* <Greeting name={42} />  Error: 'name' must be a string! */}
      <Counter />
    </div>
  );
}