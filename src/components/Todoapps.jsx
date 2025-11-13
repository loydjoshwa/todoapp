import React,{useState} from "react";
import "./Todoapp.css"

import Head from "./Head.jsx"
import Addtask from "./Addtask.jsx"
import Lists from "./Lists.jsx"

function Todoapp(){

  const [tasks,setTasks]=useState([]);

  function added(first){
    setTasks([...tasks,first])
  }

  function deleted(ind){
     setTasks(tasks.filter((_,i)=>ind!==i))
  }


    return(
      <div className="container">
        < Head />
        <Addtask added={added}/>
        <Lists tasks={tasks} deleted={deleted}/>
        
      </div>
    )
}

export default Todoapp;







