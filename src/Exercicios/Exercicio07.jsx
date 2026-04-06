import { useState } from 'react';

export default function Exercicio07() {
    const [termo, setTermo] = useState('');

    return (
        <div>
            <input
                type='text'
                value={termo}
                onChange={(evento) => setTermo(evento.target.value)}
                placeholder='Digite algo'
            />
            <p>Termo atual: {termo}</p>
        </div>
    );
}
