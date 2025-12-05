import React from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'

const Home = () => {
  const location = useLocation()
  
    console.log(location)
    const {id}=useParams();
  return (
    <div>
        <h1>Welcome to Home Page</h1>
        <nav>
            <ul>
        <Link to='/'>Reg</Link>
        </ul>
        </nav>
        <img src='https://img.freepik.com/free-photo/view-young-students-attending-school_23-2151031904.jpg?size=626&ext=jpg'></img>
    </div>
  )
}

export default Home