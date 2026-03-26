import styles from "./Todo.module.css"

const Todo = ({ todo, removeTodo, completeTodo }) => {
  return (
    <div className={styles.todo}>
      <div className={styles.left}>
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={() => completeTodo(todo.id)}
        />
        <p className={todo.isCompleted ? styles.completed : ""}>
          {todo.text}
        </p>
      </div>

      <button
        className={styles.delete}
        onClick={() => removeTodo(todo.id)}
      >
        Excluir
      </button>
    </div>
  )
}

export default Todo