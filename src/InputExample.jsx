import { useState } from "react";

function InputExample() {
    const [ Name, setName ] = useState("");

    return (
        <>
        <input type="text" value={Name} placeholder="Enter your name"
        onChange={ (e) => setName(e.target.value) } />      

        <p>Your name is: {Name || 'Heman'} </p>
        </>
    )
}       

export default InputExample;    
    
