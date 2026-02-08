import { useState } from 'react';

interface TodoProps {
    onAdd: (title: string) => void
}

export const TodoForm = ({ onAdd }: TodoProps) => {
    const [inputValue, setInputValue] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!inputValue.trim()) return;

        onAdd(inputValue)
        setInputValue('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder='Nueva tarea...'
            />
            <button type='submit'>Agregar</button>
        </form>
    )
}