import { useState } from 'react';

export default function Exercicio02() {
    const [cliques, setCliques] = useState(0);

    const acionarBotao = () => {
        setCliques((valorAtual) => valorAtual + 1);
    };

    return (
        <div>
            <h1>Total de Cliques: {cliques}</h1>
            <button onClick={acionarBotao}>Aumentar</button>
        </div>
    );
}
