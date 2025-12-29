import './App.css'
import { createElement } from 'react';

// React using JSX

// function App() {
//   const userName = "Ashutosh Jha";
//   let x = 20;
//   let y = 10;
//   return (
//     <>
//       <h3>My nam is: {userName}</h3>
//       <h3>The sum of {x} and {y} is: {x+y}</h3>
//     </>
//   )
// }

// export default App

// React without JSX

function App() {
  return createElement(
    "div",
    null,
    createElement("p", null, "Welcome into div"),
    createElement("h3", null, "This is first h3"),
    createElement("h3", { id: "h3Tag" , className : "h3Class"}, "This is Second h3")
  );
}

export default App;