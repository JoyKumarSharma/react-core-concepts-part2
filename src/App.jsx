import './App.css'
import Batsman from './batsman.jsx';
import Counter from './Counter.jsx';
import Bowler from './bowler.jsx';
function App() {

  function handleClick() {
    alert("Button clicked!")
  }

  const handleClick3 = () => {
    alert("Clicked 3")
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum)
  }

  return (
    <>
      <h3>Vite + React</h3>

      {/* Import করা দুইটা Component নিচে */}
      <Batsman />
      <Counter />
      <Bowler />

      {/* Button গুলা onclick এর মাধ্যমে বিভিন্ন alert দেখাবে */}
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){alert('Clicked 2')}}>Click me 2</button>
      <button onClick={handleClick3}>Click me 3</button>
      <button onClick={() => alert('Click 4')}>Click me 4</button>
      <button onClick={() => handleAdd5(10)}>Click add 5</button>
    </>
  )
}

export default App
