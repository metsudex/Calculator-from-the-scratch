import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

            

function App() {

  const [display, setDisplay] = useState(""); 

  const handleClick = (value) => {
    setDisplay(display + value)
  };

  const calculate = () => {
    try {
      setDisplay(eval(display).toString());
    } catch (error) {
      setDisplay("Error");
    }
  };

  return (
    <div >
      <h1>Calculator</h1>  
        <div className='display'>{display || 0 }</div>
        
            <div className='buttons'>
              <button onClick={() => handleClick("7")}>7</button>
              <button onClick={() => handleClick("8")}>8</button>
              <button onClick={() => handleClick("9")}>9</button>
              <button onClick={() => handleClick("/")} className='operator'>÷</button>
              
              <button onClick={() => handleClick("4")}>4</button>
              <button onClick={() => handleClick("5")}>5</button>
              <button onClick={() => handleClick("6")}>6</button>
              <button onClick={() => handleClick("*")} className='operator'>×</button>

              <button onClick={() => handleClick("7")}>7</button>
              <button onClick={() => handleClick("8")}>8</button>
              <button onClick={() => handleClick("9")}>9</button>
              <button onClick={() => handleClick("-")} className='operator'>−</button>

              <button onClick={() => handleClick("0")}>0</button>
              <button onClick={() => handleClick(".")}>.</button>
              <button onClick={calculate} className='equal'>=</button> 
              <button onClick={() => handleClick("+")} className='operator'>+</button> {}
              
              
             
              <button onClick={() => setDisplay("")} className='clear'>C</button>
           
             
            </div>
    </div>
  );
}

export default App;
