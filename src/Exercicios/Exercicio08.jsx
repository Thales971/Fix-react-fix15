import { useState } from 'react';

export default function Exercicio08() {
    const [tweets, setTweets] = useState(['Estudando muito!']);
    const [novoTweet, setNovoTweet] = useState('React e show');

    const enviarTweet = () => {
        setTweets((listaAtual) => [...listaAtual, novoTweet]);
    };

    return (
        <div>
            <input
                type='text'
                value={novoTweet}
                onChange={(evento) => setNovoTweet(evento.target.value)}
            />
            <button onClick={enviarTweet}>Postar</button>
            <ul>
                {tweets.map((tweet, index) => (
                    <li key={`${tweet}-${index}`}>{tweet}</li>
                ))}
            </ul>
        </div>
    );
}
