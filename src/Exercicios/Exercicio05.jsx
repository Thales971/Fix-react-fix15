export default function Exercicio05() {
    const itens = ['Espada', 'Escudo', 'Pocao'];

    return (
        <ul>
            {itens.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}
