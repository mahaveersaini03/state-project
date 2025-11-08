import { useState }  from "react"; 


function Student() {
    const [Student, setStudent] = useState({
        name: "John Doe",
        grade: "A",
        city: "New York"
    });
    
    const changeCity = () => {
        setStudent({...Student, city: "Los Angeles"});
    }   
  return (
    <>
    <div>
        <h1>Name : {Student.name}</h1>
        <p>Grade : {Student.grade} </p>
        <p>City : {Student.city} </p>

        <button onClick={changeCity}>Change City Name</button>


    </div>
    <div>Student</div>
    <div>Student</div>
    </>
  )
}

export default Student         