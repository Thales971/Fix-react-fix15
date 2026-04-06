# 🛠️ Revisão Prática Intensiva: Consertando Códigos React

Este repositório contém a resolução completa de 15 laboratórios práticos focados em auditoria,
manutenção e correção de bugs em componentes e rotinas comuns do ecossistema React.

## 🎯 Objetivo da Atividade

Não se trata da criação de um site do zero, mas de um **laboratório de correção**. Para cada
exercício, foi fornecido um código com falhas críticas ou trechos incompletos. A missão concluída
com sucesso foi diagnosticar, consertar e fazer o sistema voltar a funcionar, aplicando as melhores
práticas de React moderno.

## 🚀 Tecnologias Utilizadas

- **React 18+** (Hooks, Eventos, JSX)
- **Vite** (Bundler veloz para desenvolvimento)
- **CSS Modules** (Estilização isolada, moderna e responsiva)

## 📁 Estrutura do Projeto

O projeto foi desenhado para facilitar a revisão e visualização individual de cada exercício:

- `src/App.jsx`: Funciona como um Painel Central dinâmico (Dashboard) que permite navegar por todos
  os exercícios sem precisar trocar de arquivo ou reiniciar o servidor.
- `src/Exercicios/`: Pasta modular onde cada exercício (do 01 ao 15) está contido num componente
  separado, com sua lógica e escopo garantidos.

## 🧩 Exercícios e Correções Aplicadas

1. **O Cartão sem Nome:** Desestruturação de `props` (`nomePerfil` e `idade`) no componente filho.
2. **A Tela Congelada:** Substituição de variável let por `useState()` para habilitar a reatividade
   de um contador.
3. **O Retorno Invisível:** Correção da renderização de listas em array (`.map()` retornando JSX com
   chaves certas).
4. **O Objeto Ilegível:** Prevenção do erro de React valid child imprimindo `aluno.nome` ao invés do
   objeto inteiro.
5. **O For Proibido:** Eliminação de laço `for()` dentro do JSX, substituído corretamente por método
   iterativo `.map()`.
6. **O Botão Explosivo:** Uso de referência para a função no evento JSX (`onClick={func}`) ao invés
   de execução imediata (`onClick={func()}`).
7. **O Teclado Mudo:** Criação de Input Controlado ligando a prop `value` e o `onChange` ao
   respectivo controle de estado.
8. **O Vetor Teimoso:** Atualização de Arrays imutáveis com **Spread Operator** (`...listaAtual`),
   abandonando o método destrutivo `push()`.
9. **O Ataque DDoS Acidental:** Inserção do array de dependência vazio `[]` no `useEffect()`
   bloqueando a re-renderização infinita de _fetches_.
10. **O CSS Sintático do React:** Correção na sintaxe do estilo inline para uso de duplo `{}` e
    padronização para _camelCase_.
11. **O Objeto Apagado:** Proteção de estados compostos usando **Spread Operator em objetos**
    `...estadoAtual`, impedindo colapso de chaves não modificadas.
12. **O Chaveiro Perdido:** Resolução de Warning comum implementando prop `key` em elementos
    renderizados em listas dinâmicas.
13. **Renderização Condicional Proibida:** Remoção de `if` estático dentro da DOM Virtual e
    implementação do elegante operador Short Circuit (`&&`).
14. **O Somador Ansioso:** Implementação de chamada _Callback/Functional Updates_ de estado para
    processamento de _Batchs_ em eventos assíncronos seqüenciados.
15. **O Sensor Desligado:** Inclusão correta da variável `termo` no Array de Dependências de um
    _effect_, permitindo escuta de digitação contínua.

## 💻 Como Rodar o Projeto Localmente

1. Certifique-se de que o **Node.js** está instalado em sua máquina.
2. Navegue até o diretório do projeto: `cd fix-app`
3. Instale todas as dependências:

    ```bash
    npm install
    ```

4. Inicie o servidor de desenvolvimento:

    ```bash
    npm run dev
    ```

5. Acesse o IP/localhost exibido no terminal num navegador. Use o seletor na tela para navegar pelas
   15 atividades resolvidos!
