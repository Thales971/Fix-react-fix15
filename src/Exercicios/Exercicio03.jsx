export default function Exercicio03() {
    const compras = ['Ovo', 'Leite', 'Pao'];

    return (
        <ul>
            {compras.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}
