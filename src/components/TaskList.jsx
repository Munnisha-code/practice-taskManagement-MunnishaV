  
  
  import { Link } from "react-router";


  const TaskList = ( {mockData} ) => {
  return ( 
    <div>
        
      {mockData.map ( (task) =>  (

            <div key={task.id}>
              <Link to= {`/task/${task.id}`}>
              {task.title}
              </Link>
                
            </div>
            ) ) }
    
    </div>
  );
}


  export default TaskList;