import { useState } from 'react';

export default function Exercicio11() {
    const [form, setForm] = useState({ nome: 'Jonas', empresa: '' });

    const alterarEmpresa = () => {
        setForm((estadoAtual) => ({
            ...estadoAtual,
            empresa: 'SENAI',
        }));
    };

    return (
        <div>
            <button onClick={alterarEmpresa}>Mudar Empresa</button>
            <p>
                Nome: {form.nome} | Empresa: {form.empresa || 'Sem empresa'}
            </p>
        </div>
    );
}
