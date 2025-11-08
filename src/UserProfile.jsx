import { useState } from 'react'

function UserProfile() {
const [Name, setName] = useState("Guest");  
const [Age, setAge] = useState(18);  

  return (
    <>
    <h1>Name : {Name}</h1>
    <h3>Age : {Age}</h3>
    <button onClick={() => { setName("Mahaveer Saini")}}>Change Name</button>
    <button onClick={() => { setAge( Age+1 )}}>Change Age</button>
      </>
  )
}

export default UserProfile