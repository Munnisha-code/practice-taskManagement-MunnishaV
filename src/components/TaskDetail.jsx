
import {useParams, Link } from "react-router";
import App from "../App";



function TaskDetail ({mockData}) {

    const {id} = useParams();

    const task = mockData.find(
        (task) => task.id === Number(id)
    ) ;
    
    
    return ( 
    <div>

    <h1>Task Details</h1>

    <p> {task.title} </p>

    <p> {task.description}</p>

     <Link to="/">Back to Task List</Link>

    </div>
  );
}

export default TaskDetail;