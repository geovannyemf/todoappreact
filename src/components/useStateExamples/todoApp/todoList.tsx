import type { Todo } from "../../../../types/todo";

interface Props {
    todos: Todo[],
    onToggle: (id: number) => void,
    onDelete: (id: number) => void
}

export const TodoList = ({ todos, onToggle, onDelete }: Props) => {
    if (todos.length === 0) {
        return <p style={{ textAlign: 'center' }}>No hay tareas aun. Agrega una tarea</p>
    }

    return (
        <ul className="todo-list">
            {todos.map((todo) => (
                <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                    <span
                        onClick={() => onToggle(todo.id)}
                        style={{
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            cursor: 'pointer',
                            flexGrow: 1
                        }}
                    >
                        {todo.title}
                    </span>
                    <button onClick={() => onDelete(todo.id)}
                        style={{ marginLeft: '10px', background: 'red' }}>
                        X
                    </button>
                </li>

            ))}
        </ul>

    );
}