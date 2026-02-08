import { useState, useEffect } from "react";

export const BasicUse = () => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Component mounted for the first time");
    },[]);

    useEffect(() => {
        console.log(`Count has changed to: ${count}`);
    }, [count]);

    return (
        <div style={{padding: '20px', textAlign: 'center'}}>
            <h2>Practicing use Effect</h2>
            <p style={{fontSize: '24px', fontWeight:'bold'}}>
                Counter: <span style={{color: 'blue'}}>{count}</span>
            </p>
            <button onClick={() => setCount(count+1)} 
                style={{
                    padding: '10px 20px', 
                    fontSize: '16px', 
                    cursor: 'pointer',
                    backgroundColor: '#007BFF',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px'}}>
                ➕ Increment
            </button>
            <div style={{ marginTop: '20px', textAlign: 'left', background: '#f0f0f0', padding: '10px' }}>
                <p><strong>¿Qué deberías ver en la consola?</strong></p>
                <ul>
                <li>🔵 "Componente BasicUse MONTÓ" — UNA sola vez</li>
                <li>📊 "El contador cambió a: 0" — al montar</li>
                <li>⏱️ "Iniciando interval" — al montar</li>
                <li>⏰ "Tick: pasó 1 segundo" — cada segundo (indefinidamente)</li>
                <li>Cuando hagas click: 📊 "El contador cambió a: 1" (o 2, 3...)</li>
                <li>🧹 "Limpiando: deteniendo el interval" — cuando desmontamos el componente</li>
                </ul>
            </div>
        </div>
    )
}