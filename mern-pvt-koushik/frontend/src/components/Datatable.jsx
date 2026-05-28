import React,{useState,useEffect} from 'react'
import axios from "axios";

const Datatable = () => {
  const [student,setStudent] = useState([]);

  const fetchstudents = async()=>{
   const res= await axios.get("http://localhost:5500/api/student");
    setStudent(res.data);

  }

  useEffect(()=>{
    fetchstudents();
  },[]);


  return <>
  <table>
    <tr>
      <th>name</th>
      <th>course</th>
    </tr>
    {
      student.map(x=>(
        <tr>
          <td>{x.name}</td>
           <td>{x.course}</td>
        </tr>
      ))
    }
  </table>
  
  
  </>
}

export default Datatable