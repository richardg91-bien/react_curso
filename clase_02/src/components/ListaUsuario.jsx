import { React } from "react";

const ListaUsuario = () => { 
      const usuarios=["nicolas", "ROSA", "MARIA", "fACUNDO"]

      return (
        <ul>
            {usuarios.map((usuario) => 
                <li key={usuario}>
                    {usuario}
                </li>
            )}
        </ul>
      )
    }

        export default ListaUsuario