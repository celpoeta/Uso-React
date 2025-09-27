import { useState } from 'react';

const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <section>
            <h2>
                El contador es: {count}
            </h2>
            <button onClick={() => setCount(count + 1)}>
                Incrementar
            </button>
            <button style={{ margin: '10px' }} onClick={() => setCount(count - 1)}>
                Restar
            </button>
        </section>
    );
}

export default Counter;