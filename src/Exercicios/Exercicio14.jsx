import { useState } from 'react';

export default function Exercicio14() {
    const [dinheiro, setDinheiro] = useState(0);

    const transferir = () => {
        setDinheiro((valorAntigo) => valorAntigo + 100);
        setDinheiro((valorAntigo) => valorAntigo + 100);
    };

    return (
        <div>
            <button onClick={transferir}>Depositar R$ 200,00</button>
            <p>Saldo: R$ {dinheiro},00</p>
        </div>
    );
}
