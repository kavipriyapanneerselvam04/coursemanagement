import { Button } from '@mui/material';
import updateComponent from '../HOC/Hoc';
const Person1 = ({num,handleOut}) => {
    
  return (
    <div>
           <h1>{num}</h1>
           <Button onClick={handleOut}>Submit</Button>
           

    </div>
  )
}

export default updateComponent(Person1)