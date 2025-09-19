import './App.css'
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([])

  const addTask = (text) => {
    const newTask = {
      id: Date.now(), 
      text,
      completed: false
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => 
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  return (
    <div className="wrap">
      <TodoForm addTask={addTask} />
      <TodoList tasks={tasks} toggleTask={toggleTask} />
    </div>
  )
}

export default App
