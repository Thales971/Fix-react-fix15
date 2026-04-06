import { useEffect, useState } from 'react';

export default function Exercicio09() {
    const [dados, setDados] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then((info) => setDados(info))
            .catch(() => setDados([]));
    }, []);

    return <div>Total de registros: {dados.length}</div>;
}
