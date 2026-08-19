import React, { useState } from 'react'
import "./App.css"
const App = () => {

  const [dailyTask, setDailyTasks] = useState("")
  const [tasks, setTasks] = useState([])
  const submit = (e) => {
    e.preventDefault()
    if (!dailyTask) {
      alert("Empty string is not allowed")
    } else {
      if (tasks.includes(dailyTask)) {
        alert("Task already exist")
        setDailyTasks("")
      } else {
        setTasks((prevV) => [...prevV, dailyTask])
        setDailyTasks("")
      }

    }

  }
  
  const del = (a) => {
    console.log("Item deleted", a);
    const filteredTasks = tasks.filter((task) => task !== a)
    setTasks(filteredTasks)
  }


  return (
    <div>
      <div className="container">
        <div className="form">
          <h1 className='mb-4'>Add Your Tasks Here</h1>
          <form action="" onSubmit={submit}>
            <input className='input-field' type="text" placeholder='Enter your tasks here' value={dailyTask} onChange={(e) => setDailyTasks(e.target.value)} />
            <button type='submit' className='btn btn-success'>Add Task</button>
          </form>

          <div className="row">
            {
              tasks.map((task) => (
                <div className='list-items' key={task}>
                <h1>{task}</h1>
                <button className='btn btn-danger' onClick={() => del(task)}>Delete</button>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default App


// import export statements, JSX, Basic react
// Props
// Maps ( Lists )
// React Router dom
// State Management ( Hooks, useState )
// Form Handling