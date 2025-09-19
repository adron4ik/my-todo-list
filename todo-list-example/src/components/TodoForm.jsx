import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './TodoForm.css'

const TodoForm = ({ addTask }) => {
  const [text, setText] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      addTask(text)
      setText("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className='task-form-wrap' style={{ display: "flex", gap: "10px" }}>
      <TextField 
        id="outlined-basic" 
        label="Write your task:"
        variant="outlined" 
        value={text}
        onChange={(e) => setText(e.target.value)}
        fullWidth
      />
      <Button variant="contained" type="submit">Add Task</Button>
    </form>
  )
}

export default TodoForm
