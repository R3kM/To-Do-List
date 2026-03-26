import { useState } from "react"
import Todo from "./components/Todo.jsx"
import TodoForm from "./components/TodoForm.jsx"
import styles from "./App.module.css"

export default function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    const newTodos = [...todos, {
      id: Math.floor(Math.random() * 10000),
      text,
      isCompleted: false,
    }]
    setTodos(newTodos)
  }

  const removeTodo = (id) => {
    const filteredTodos = todos.filter(todo => todo.id !== id)
    setTodos(filteredTodos)
  }

  const completeTodo = (id) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    )
    setTodos(newTodos)
  }

  const pending = todos.filter(t => !t.isCompleted).length

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>To-Do List</h1>
      <p className={styles.subtitle}>Gerencie suas tarefas facilmente</p>

      <TodoForm addTodo={addTodo} />

      <div className={styles.list}>
        {todos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            removeTodo={removeTodo}
            completeTodo={completeTodo}
          />
        ))}
      </div>

      <p className={styles.counter}>
        Você tem {pending} tarefas pendentes.
      </p>

      <div className={styles.actions}>
        <button onClick={() => setTodos(todos.map(t => ({...t, isCompleted: true})))}>
          Marcar Todas
        </button>
        <button onClick={() => setTodos(todos.filter(t => !t.isCompleted))}>
          Limpar Concluídas
        </button>
      </div>
    </div>
  )
}