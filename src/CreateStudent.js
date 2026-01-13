import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function CreateStudent() {
    const[Id,setId]=useState("")
    const[Name,setName]=useState("")
    const[Place,setPlace]=useState("")
    const[Phone,setPhone]=useState("")
    const navigate=useNavigate();
    const [validation,setValidation]=useState(false);
    const handleSubmit=(e)=>{
      e.preventDefault();
      const studentData = {
  Id: Id,
  Name: Name,
  Place: Place,
  Phone: Phone
};
      console.log(studentData);
      fetch("http://localhost:8000/students",{
        method:'POST',
        headers:{
          "content-type":"application/json"
        },
body:JSON.stringify(studentData)
      })
      .then((res)=>{
        alert("student Data stored successfully")
        navigate("/");
      })
      .catch((err)=>console.log(err.message))
    }
  return (
    <div className="table">
      <h1>Create Student</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="Id">Id</label>
        <input type="text" id="Id" name="Id"  required value={Id} onChange={e=>setId(e.target.value)} />
        {Name.length===0 && validation && <span className="errorMsg">Please enter your name</span>}

        <label htmlFor="Name">Name</label>
        <input type="text" id="Name" name="Name" required value={Name} onChange={e=>setName(e.target.value)}/>
         {Name.length===0 && validation &&<span className="errorMsg">Please enter your name</span>}

        <label htmlFor="Place">Place</label>
        <input type="text" id="Place" name="Place" required value={Place} onChange={e=>setPlace(e.target.value)}/>
         {Name.length===0 && validation &&<span className="errorMsg">Please enter your Place</span>}

        <label htmlFor="Phone">Phone</label>
        <input type="text" id="Phone" name="Phone" required value={Phone} onChange={e=>setPhone(e.target.value)}/>
         {Name.length===0 && validation &&<span className="errorMsg">Please enter your Phone</span>}

        <div>
          <button className="btn btn-info">Save</button>
          <Link to="/" className="btn btn-dangerous">Back</Link>
        </div>
      </form>
    </div>
  );
}

export default CreateStudent;
