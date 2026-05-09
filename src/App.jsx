import React from 'react'
import { useState } from 'react'

const App = () => {
   const[task,setTask]=useState("")

   const [todos,setTodos]=useState([])

   function handleInput(e){
    setTask(e.target.value)
   }

   function addTask(){
    if(task==="")return

    const  newTodo={
      id:Date.now(),
      text:task
    }

    setTodos([...todos,newTodo])
    setTask("")
   }

  //  delete
  function deleteTodo(id){
    const updateTodo=todos.filter((tod)=>tod.id !== id)
    setTodos(updateTodo)
  }
  return (
   
    <div>

      <h1>The todo App</h1>

<input type='text' value={task} placeholder='enter task' onChange={handleInput} />


<button onClick={addTask}>AddTask</button>

{/* conditional rendering */}

{
  todos.length === 0
  ?<h2>no task found</h2>
  :todos.map((tod)=>(
        <div key={tod.id}>
      <h2>{tod.text}</h2>
      <button onClick={()=>deleteTodo(tod.id)}>delete</button>
    </div>

  )

  )
}






    </div>

  )
}

export default App