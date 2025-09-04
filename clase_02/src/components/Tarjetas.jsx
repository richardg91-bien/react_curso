import React from "react";



const TarjetaProyecto = ({ titulo, descripcion, botonTexto, equipo }) => {
  return (
    <div style={styles.card}>
      {/* Título y descripción del proyecto */}
      <h2 style={styles.title}>{titulo}</h2>
      <p style={styles.description}>{descripcion}</p>

      {/* Miembros del equipo */}
      <div style={styles.equipoContainer}>
        {equipo.map((miembro, index) => (
          <div key={index} style={styles.miembro}>
            <img
              src={miembro.imagen}
              alt={miembro.nombre}
              style={styles.imagen}
            />
            <h3 style={styles.nombre}>{miembro.nombre}</h3>
            <p style={styles.rol}>{miembro.rol}</p>
          </div>
        ))}
      </div>

      {/* Botón */}
      <button style={styles.button}>{botonTexto}</button>
    </div>
  );
};

// Estilos inline
const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    maxWidth: "600px",
    margin: "20px auto",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: "24px",
    marginBottom: "10px",
  },
  description: {
    fontSize: "16px",
    marginBottom: "20px",
    color: "#555",
  },
  equipoContainer: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "20px",
  },
  miembro: {
    width: "120px",
    textAlign: "center",
  },
  imagen: {
    borderRadius: "50%",
    width: "100px",
    height: "100px",
    objectFit: "cover",
    marginBottom: "8px",
  },
  nombre: {
    fontSize: "16px",
    fontWeight: "bold",
  },
  rol: {
    fontSize: "14px",
    color: "#777",
  },
  button: {
    padding: "10px 16px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default TarjetaProyecto;
