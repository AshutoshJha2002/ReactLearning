import './App.css'

// function App(){
//   const name = 'Ashutosh Jha';
//   return(
//     <>
//     <h1>JSX With Curly Braces</h1>
//     <h3>{name}</h3>
//     </>
//   )
// }

function App() {
  let x = 10;
  let y = 20;

  function fruit() {
    return 'Apple';
  }

  function sum(a, b) {
    return a + b;
  }

  function operation(a, b, op) {
    if (op == '+') {
      return a + b;
    }
    else if (op == '-') {
      return a - b;
    } else {
      return a * b;
    }
  }

  const userObj = {
    name: "Ashutosh Jha",
    email: "aj26@gmail.com",
    age: 29
  }

  const userArray = ['sam', 'peter', 'bruce'];

  const imagePath = 'https://img.freepik.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80'; 
  return (
    <>
      <h1>{x + y}</h1>
      {fruit()}
      <h1>{sum(10, 100)}</h1>
      <h1>{sum(20, 10, '+')}</h1>
      <h1>{name ? name : "User Not Found"}</h1>
      <h1>{userObj.name}</h1>
      <h1>{userArray[0]}</h1>
      <img src = {imagePath}/>
    </>
  )
}

export default App
