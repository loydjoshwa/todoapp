import React from 'react'

const Lists = ({tasks,deleted}) => {

  function handledelete(index){
    deleted(index)
  }

  return (
    <div >
      {tasks.map((task,index)=>(
        <div key={index} className='col lists' >
             {task.toUpperCase()}
             <button className='btn btn-danger'  onClick={()=>handledelete(index)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default Lists
