import { useState } from "react";

const NameForm = () => {
    const [name, setName] = useState('');

    return (
        <section>
            <h2>Formulario de Nombre</h2>
            <input type="text" placeholder="Ingresa tu nombre" value={name}
                onChange={(event) => setName(event.target.value)} />
            <p>Hola, {name}</p>
        </section>
    )
}

export default NameForm;