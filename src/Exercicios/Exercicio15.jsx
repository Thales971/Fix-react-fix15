import { useEffect, useState } from 'react';

export default function Exercicio15() {
    const [termo, setTermo] = useState('Martelo');
    const [quantidade, setQuantidade] = useState(0);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts?q=${termo}`)
            .then((res) => res.json())
            .then((dados) => setQuantidade(dados.length))
            .catch(() => setQuantidade(0));
    }, [termo]);

    return (
        <div>
            <input value={termo} onChange={(evento) => setTermo(evento.target.value)} />
            <p>Resultados simulados: {quantidade}</p>
        </div>
    );
}
