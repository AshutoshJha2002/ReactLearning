import { useState } from "react";
import Counter from "./Counter";
// Example without useState

// function App() {
//   let fruit = 'Apple';
//   const handleFruit = () => {
//     fruit = 'Banana';
//     console.log(fruit);
//   }
//   return (
//     <div>
//       <h1>{fruit}</h1>
//       <button onClick={handleFruit}>Change Fruit Name</button>
//     </div>
//   )
// }

// Example with useState

function App(){
  const [fruit, setFruit] = useState("Apple");
  const handleFruit = () => {
    setFruit("Banana");
  }
  return (
    <div>
      <h1>{fruit}</h1>
      <button onClick = {handleFruit}>Change Fruit Name</button>
      <Counter />
    </div>
  )
}

export default App;
