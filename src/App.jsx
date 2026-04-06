import { useState } from 'react';
import styles from './App.module.css';
import Exercicio01 from './Exercicios/Exercicio01';
import Exercicio02 from './Exercicios/Exercicio02';
import Exercicio03 from './Exercicios/Exercicio03';
import Exercicio04 from './Exercicios/Exercicio04';
import Exercicio05 from './Exercicios/Exercicio05';
import Exercicio06 from './Exercicios/Exercicio06';
import Exercicio07 from './Exercicios/Exercicio07';
import Exercicio08 from './Exercicios/Exercicio08';
import Exercicio09 from './Exercicios/Exercicio09';
import Exercicio10 from './Exercicios/Exercicio10';
import Exercicio11 from './Exercicios/Exercicio11';
import Exercicio12 from './Exercicios/Exercicio12';
import Exercicio13 from './Exercicios/Exercicio13';
import Exercicio14 from './Exercicios/Exercicio14';
import Exercicio15 from './Exercicios/Exercicio15';

const listaExercicios = [
    { id: 1, titulo: 'Exercicio 1 - Props e Componentes', component: Exercicio01 },
    { id: 2, titulo: 'Exercicio 2 - Estado Base', component: Exercicio02 },
    { id: 3, titulo: 'Exercicio 3 - Map com Retorno', component: Exercicio03 },
    { id: 4, titulo: 'Exercicio 4 - Map com Objetos', component: Exercicio04 },
    { id: 5, titulo: 'Exercicio 5 - Iteracao com map', component: Exercicio05 },
    { id: 6, titulo: 'Exercicio 6 - Eventos JSX', component: Exercicio06 },
    { id: 7, titulo: 'Exercicio 7 - Input Controlado', component: Exercicio07 },
    { id: 8, titulo: 'Exercicio 8 - Arrays Imutaveis', component: Exercicio08 },
    { id: 9, titulo: 'Exercicio 9 - useEffect Mount', component: Exercicio09 },
    { id: 10, titulo: 'Exercicio 10 - Inline Style', component: Exercicio10 },
    { id: 11, titulo: 'Exercicio 11 - Spread em Objeto', component: Exercicio11 },
    { id: 12, titulo: 'Exercicio 12 - key no map', component: Exercicio12 },
    { id: 13, titulo: 'Exercicio 13 - Render Condicional', component: Exercicio13 },
    { id: 14, titulo: 'Exercicio 14 - Functional Update', component: Exercicio14 },
    { id: 15, titulo: 'Exercicio 15 - Dependencia useEffect', component: Exercicio15 },
];

export default function App() {
    const [exercicioAtivoId, setExercicioAtivoId] = useState(1);

    const exercicioAtivo =
        listaExercicios.find((item) => item.id === exercicioAtivoId) || listaExercicios[0];

    const ComponenteExercicio = exercicioAtivo.component;
    const totalExercicios = listaExercicios.length;

    return (
        <main className={styles.appShell}>
            <header className={styles.appHeader}>
                <div className={styles.appCopy}>
                    <p className={styles.appKicker}>Laboratorio React</p>
                    <h1 className={styles.appTitle}>Revisao rapida</h1>
                    <p className={styles.appDescription}>
                        Cada exercicio esta isolado em <strong>src/Exercicios</strong>. Escolha um
                        item, teste a correcao e compare com o enunciado.
                    </p>
                    <div className={styles.appMeta}>
                        <span className={styles.appChip}>{totalExercicios} exercicios</span>
                        <span className={styles.appChip}>Sem trocar de arquivo</span>
                        <span className={styles.appChip}>Build validado</span>
                    </div>
                </div>
            </header>

            <section className={styles.appControls}>
                <div className={styles.appSelectGroup}>
                    <label htmlFor='seletor-exercicio' className={styles.appLabel}>
                        Exercicio ativo
                    </label>
                    <select
                        id='seletor-exercicio'
                        value={exercicioAtivoId}
                        onChange={(evento) => setExercicioAtivoId(Number(evento.target.value))}
                        className={styles.appSelect}>
                        {listaExercicios.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.id} - {item.titulo}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={styles.appActions}>
                    <button
                        type='button'
                        className={styles.appButton}
                        disabled={exercicioAtivoId === 1}
                        onClick={() =>
                            setExercicioAtivoId((valorAtual) => Math.max(1, valorAtual - 1))
                        }>
                        Anterior
                    </button>
                    <button
                        type='button'
                        className={styles.appButton}
                        disabled={exercicioAtivoId === totalExercicios}
                        onClick={() =>
                            setExercicioAtivoId((valorAtual) =>
                                Math.min(totalExercicios, valorAtual + 1)
                            )
                        }>
                        Proximo
                    </button>
                </div>
            </section>

            <section className={styles.appPanel}>
                <div className={styles.appPanelHeader}>
                    <div>
                        <p className={styles.appPanelKicker}>Exercicio {exercicioAtivo.id}</p>
                        <h2 className={styles.appPanelTitle}>{exercicioAtivo.titulo}</h2>
                    </div>
                    <span className={styles.appStatus}>
                        {exercicioAtivo.id} / {totalExercicios}
                    </span>
                </div>

                <ComponenteExercicio />
            </section>
        </main>
    );
}
