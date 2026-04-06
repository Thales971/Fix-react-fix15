export default function Exercicio06() {
    const dispararMisseis = () => alert('Misseis lancados!');

    return (
        <div>
            <h2>Painel de Controle</h2>
            <button onClick={dispararMisseis}>ATIRAR</button>
        </div>
    );
}
