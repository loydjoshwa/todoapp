import React,{useState} from 'react'

const Addtask = ({added}) => {

const [state,setState]=useState("");
function inputhandle(e){
    setState(e.target.value)
}

function handleclick(){
    if(state.trim()==="") return;
    added(state);
    setState("")
}

return (
    <div className='col third'>
        <input className='inputbox' type="text" placeholder=' Type task here' value={state} onChange={inputhandle}  />

        <button className='btn btn-primary bg-success' onClick={handleclick}>Add</button>
       
    </div>
  )
}

export default Addtask;