
import './App.css';

function App() {
  
  function callFun() {              // this is a function we want to call it
    alert ("Function called");
  }

  const fruits = () => {            // this is a arrow function 
    alert("Apple");
  }

   const colors= (name) => {            // passing parameter to function in jsx
    alert(name);
  }

  function sum() {
   alert(10+20);
  }
  function sub() {
   alert(10-20);
  }
  function multi() {
   alert(10*20);
  }

  function value(x,y) {
    alert(x * y);
  }
 


  return (
    <div>
      <h1>call a function</h1>
       <button onClick={callFun}>Click me</button>
        <button onClick={fruits}>Click me</button>
        <button onClick={ () => colors("orange")}>Click me</button>
        <button onClick={ () => colors("Banana")}>Banana</button>
        <button onClick={sum}>Click me</button>
        <button onClick={sub}>Click me</button>
        <button onClick={multi}>Click me</button>
        <button onClick={ () => value(10,20)}>Click me</button>
    </div>
  );
}

export default App;
