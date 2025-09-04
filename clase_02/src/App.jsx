import React from "react";
import Productos from "./components/Productos";
import ListaUsuario from './components/ListaUsuario';
import Botones from "./components/Botones";
import Tarjeta from "./components/Tarjetas";
import Botonm from "./components/Botonm";

const App = () => {
  const equipo = [
  { nombre: "Silvia", rol: "Product Owner", imagen: "https://via.placeholder.com/100" },
  { nombre: "Luis", rol: "Diseñador UX/UI", imagen: "https://via.placeholder.com/100" },
  { nombre: "Matías", rol: "Desarrollador", imagen: "https://via.placeholder.com/100" },
  { nombre: "Sabrina", rol: "Desarrolladora", imagen: "https://via.placeholder.com/100" },
];
  const productos = ["Manzanas", "Peras", "Naranjas"];
  


  return (
    <div className="app-container">
      <section>
        <h2>Usuarios</h2>
        <ListaUsuario />
      </section>
      <section>
        <div>
          <Botonm tipo="aceptar">Aceptar</Botonm>
          <Botonm tipo="cancelar">Cancelar</Botonm>
          <Botonm tipo="eliminar">Eliminar</Botonm>
          <Botonm tipo="info">Info</Botonm>
        </div>
        <Botones />
      </section>
      <section>
        <h2>Productos</h2>
        <Productos productos={productos} />
      </section>
      <section>
        <h1>Promociones</h1>
        <Tarjeta
          titulo="Plataforma de Gestión"
        descripcion="Una herramienta para optimizar la gestión de equipos."
        botonTexto="Explorar proyecto"
        equipo={equipo}
        />
      </section>
    </div>
  );
};

export default App;
