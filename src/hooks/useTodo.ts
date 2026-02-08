import { useState, useEffect } from 'react';
import type { Todo } from '../types/todo';

export const useTodo = () => {
    const [todos, setTodos] = useState<Todo[]>(() => {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : []
    });

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (title: string) => {
        const newTodo: Todo = {
            id: Date.now(),
            title,
            completed: false
        };
        setTodos([...todos, newTodo]);
    }

    const toggleTodo = (id: number) => {
        setTodos(todos.map(
            todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    const deleteTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    return { todos, addTodo, toggleTodo, deleteTodo };
}
