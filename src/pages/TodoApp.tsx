import { TodoForm } from "../components/useStateExamples/todoApp/todoForm";
import { TodoList } from "../components/useStateExamples/todoApp/todoList";
import { useTodo } from "../hooks/useTodo";

export const TodoApp = () => {
    const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();

    return (
        <> 
            <h1>Mis tareas</h1>
            <TodoForm onAdd={addTodo} />
            <TodoList
                todos={todos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
            />
        </>
    );
}