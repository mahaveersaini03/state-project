import { useState } from "react"

function ToggleTex() {
    const [isVisible, SetVisible ] = useState (false);
  return (
    <>
    <button onClick={ () => SetVisible(!isVisible)}>

            {
                isVisible ? "Hide" : "Show"
            } Text
        
    </button> 
        {isVisible && <p>This is Secret Message!</p> }
        </>
  )
  
}

export default ToggleTex