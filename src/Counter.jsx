import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  const increase = () => {
    setCount(count + 1);
  } ;

    const Dcrease = () => {
    setCount(count - 1);
  } 

  return (  
        <div>   
            <h1>Counter: {count}</h1>       
            <button onClick={increase}>Increase</button>        
            <button onClick={Dcrease}>Dcrease</button> 
        </div>                      
  )
}
export default Counter;         