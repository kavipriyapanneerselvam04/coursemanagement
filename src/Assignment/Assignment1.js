// import React from 'react'
// import axios from 'axios'
// import { useEffect,useState } from 'react'
// //import './Ass1.css';
// const Assignment1=()=>{
//     const[num,setNum]=useState([])
//     const[user,setUser]=useState("")
// useEffect(() => {
  
//     axios.get('https://jsonplaceholder.typicode.com/users/1').then((res)=>{
//         console.log("Mounting",res.data)
//         setNum([res.data])
        
//     })
// }, [])
// const handleChange=(event)=>{
//     setUser(event.target.value)
// }
// const handlepost=()=>{
// axios.post('https://jsonplaceholder.typicode.com/users',{name:user}).then((res)=>{
//     setNum([...num,res.data])
// })
// }
// const handleput=()=>{
//     axios.put('https://jsonplaceholder.typicode.com/users/1',{name:user}).then((res)=>{
//         setNum([res.data])
//     })
// }
// const handleDelete=()=>{
//     axios.delete('https://jsonplaceholder.typicode.com/users/1',{name:user}).then((res)=>{
//         setNum([])
//     })
// }
//   return (
    
//     <div className='x'>
//         <center>
//         {num.map((val,index)=>(
//        <li key={index}>{val.name}</li>
//         ))
//     }
//      <br></br>
//      <br></br>
//         <input type='text' value={user} onChange={handleChange}></input><br></br>
//         <button onClick={handlepost}>Post</button><br></br>
//         <button onClick={handleput}>Put</button><br></br>
//         <button onClick={handleDelete}>Delete</button>
//         </center>
//     </div>
    
//   )
// }
// export default Assignment1;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Assignment1.css';
const Assignment1 = () => {
    const [num, setNum] = useState([]);
    const [user, setUser] = useState("");

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users/1')
            .then(res => {
                console.log("Data fetched:", res.data);
                setNum([res.data]);
            })
            .catch(err => console.error("Error fetching data:", err));
    }, []);

    const handleChange = (event) => setUser(event.target.value);

    const handlePost = () => {
        if (user.trim()) {
            axios.post('https://jsonplaceholder.typicode.com/users', { name: user })
                .then(res => setNum([...num, res.data]))
                .catch(err => console.error("Error posting data:", err));
        } else {
            alert("Please enter a valid name.");
        }
    };
    const handlePut = () => {
        if (user.trim()) {
            axios.put('https://jsonplaceholder.typicode.com/users/1', { name: user })
                .then(res => setNum([res.data]))
                .catch(err => console.error("Error updating data:", err));
        } else {
            alert("Please enter a valid name.");
        }
    };
    const handleDelete = () => {
        axios.delete('https://jsonplaceholder.typicode.com/users/1')
            .then(() => setNum([]))
            .catch(err => console.error("Error deleting data:", err));
    };
    return (
        <div className="x">
            <center>
                <ul>
                    {num.map((val, index) => (
                        <li key={index}>{val.name}</li>
                    ))}
                </ul>
                <input type="text" value={user} onChange={handleChange} placeholder="Enter name" /><br />
                <button onClick={handlePost}>Post</button><br />
                <button onClick={handlePut}>Put</button><br />
                <button onClick={handleDelete}>Delete</button>
            </center>
        </div>
    );
};
export default Assignment1;

