import React from 'react';

const Botonm = ({ tipo = 'default', children, ...props }) => {
  const colores = {
    aceptar: '#4CAF50',
    cancelar: '#FFC107',
    eliminar: '#F44336',
    info: '#2196F3',
    default: '#9E9E9E'
  };

  const estilo = {
    padding: '10px 20px',
    margin: '5px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    backgroundColor: colores[tipo] || colores.default,
    color: tipo === 'cancelar' ? 'black' : 'white'
  };

  return (
    <button style={estilo} {...props}>
      {children}
    </button>
  );
};

export default Botonm;
