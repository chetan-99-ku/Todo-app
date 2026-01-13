import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

 function StudentTabel(){
    const[student,setStudents]=useState([]);
useEffect(() => {
  fetch("http://localhost:8000/students")
    .then(res => res.json())
    .then(data => {
      console.log("API RESPONSE:", data);   
      setStudents(data);                  
    })
    .catch(err => console.log(err));
}, []);


    return(
        <div className="table">
            <h1>StudentTabel</h1>
            <Link to="student/create" className="btn btn-add">Add new Student</Link>
            <div>
                <table>
                    <thead>
                        <tr>
                            <th> Id</th>
                            <th> Name</th>
                            <th>Place </th>
                            <th>Phone </th>
                            <th>Action </th>
                        </tr>
                    </thead>
                    <tbody>
                       {
                    Array.isArray(student) && student.map(item => (
                    <tr key={item.Id}>
                            <td>{item.Id}</td>
                            <td>{item.Name}</td>
                            <td>{item.Place}</td>
                            <td>{item.Phone}</td>
                            <td>
                               <a href="" className="btn btn-info">View</a>
                               <a href="" className="btn btn-primary">Edit</a>
                               <a href="" className="btn btn-dangerous">Delet</a>
                            </td>
                        </tr>
                       )) 
                       }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
 export default StudentTabel;