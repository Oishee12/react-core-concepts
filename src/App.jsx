import Counter from './Counter';
import './App.css'
import Batsman from './Batsman';

function App() {
  function handleClick(){
    alert("You Clicked me!");
  }

  const handleClick2 = () => {
    alert('You clicked me')
  }

  const handleClick3 = (num) => {
    const sum = num + 5;
    alert(sum);
  }

  return (
    <>
          <h1>Get started</h1>
        <Batsman></Batsman>
        <Counter></Counter>
      <br /><br /><br />
          <button onClick={handleClick}>Click Me</button>
          <button onClick={handleClick2}>Click Me2</button>
          <button onClick={()=> handleClick3(5)}>Click Me3</button>
          <button onClick = {() => {alert('Its an inline event handler')}}>click Me4</button>
    </>
  )
}

export default App
