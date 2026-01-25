import './App.css'

function App() {
  // function callFunc(){
  //   alert("Function called");
  // }

  const fruit = (name)=>{
    alert(name);
  }
  return(
    <>
    {/* <button onDoubleClick={callFunc}>Click Me</button> */}
    <button onClick={()=> {fruit("Apple")}}>Apple</button>
    <button onClick={()=> fruit("Banana")}>Banana</button>
    </>
  )
}

export default App