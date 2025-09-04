import React from 'react';
import Botonm from './Botonm';
const Botones = () => {
    const botones = ["aceptar", "cancelar", "eliminar"];

    return (
        <div>
            {botones.map((btn) => (
                <Botonm key={btn} tipo={btn}>{btn.charAt(0).toUpperCase() + btn.slice(1)}</Botonm>
            ))}
        </div>
    );
};

export default Botones;
