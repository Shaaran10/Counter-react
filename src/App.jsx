import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
 
  const [count, setCount] = useState(0);


  const increment = () => setCount(prevCount => prevCount + 1);
  const decrement = () => setCount(prevCount => prevCount - 1);
  const reset = () => setCount(0);

  return (
    <div class='sha'>
      <h1>Counter: {count}</h1>
      <br />
      <br />
      <section>
        <button class='new' onClick={increment}>+ Increment</button>

      </section>
    
      <section>
        <button class='new' onClick={reset} >Reset</button>
      </section>
      
      <section>
        <button class='new' onClick={decrement}>- Decrement</button>
      </section>
      
    </div>
  );
}

export default App
