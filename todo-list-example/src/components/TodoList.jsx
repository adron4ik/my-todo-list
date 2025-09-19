

const TodoList = ({tasks, toggleTask}) => {
 

  return (
   <ul style={{ listStyle: "none", padding: 0 }}>
    {tasks.map((task) => (
      <li key={task.id} style={{ marginBottom: "8px" }}>
        <label>
          <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
              {task.text}
            </span>
        </label>
      </li>
    ))}
   </ul>
  );

}

export default TodoList