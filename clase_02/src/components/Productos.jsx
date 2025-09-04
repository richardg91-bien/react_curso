import React from "react";

// Componente que recibe los productos como prop
const ListaProductos = ({ productos }) => {
  return (
    <div>
      <h2>Lista de productos</h2>
      <ol>
        {productos.map((producto, index) => (
          <li key={index}>{producto}</li>
        ))}
      </ol>
    </div>
  );
};

export default ListaProductos;
