import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import FormularioColaborador from "./components/FormularioColaborador";
import ListaColaboradores from "./components/ListaColaboradores";

function App() {
  const [colaboradores, setColaboradores] = useState([]);
  const [filtroBusqueda, setFiltroBusqueda] = useState("");
  const [modoEdicion, setModoEdicion] = useState(false);
  const [colaboradorEditando, setColaboradorEditando] = useState(null);

  function agregarColaborador(nuevoColaborador) {
    setColaboradores([...colaboradores, nuevoColaborador]);
  }

  function eliminarColaborador(id) {
    const nuevaLista = colaboradores.filter(function (colaborador) {
      return colaborador.id !== id;
    });
    setColaboradores(nuevaLista);
  }

  function iniciarEdicion(colaborador) {
    setModoEdicion(true);
    setColaboradorEditando(colaborador);
  }

  function actualizarColaborador(colaboradorActualizado) {
    const listaActualizada = colaboradores.map(function (colaborador) {
      if (colaborador.id === colaboradorActualizado.id) {
        return colaboradorActualizado;
      }
      return colaborador;
    });
    setColaboradores(listaActualizada);
    setModoEdicion(false);
    setColaboradorEditando(null);
  }

  const colaboradoresFiltrados = colaboradores.filter(function (colaborador) {
    return (colaborador.nombre + " " + colaborador.apellido)
      .toLowerCase()
      .includes(filtroBusqueda.toLowerCase());
  });

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Formulario de Renta Líquida</h2>
      <div className="row">
        <div className="col-md-6">
          <FormularioColaborador
            agregarColaborador={agregarColaborador}
            modoEdicion={modoEdicion}
            colaboradorEditando={colaboradorEditando}
            actualizarColaborador={actualizarColaborador}
          />
        </div>
        <div className="col-md-6">
          <ListaColaboradores
            colaboradores={colaboradoresFiltrados}
            filtroBusqueda={filtroBusqueda}
            setFiltroBusqueda={setFiltroBusqueda}
            eliminarColaborador={eliminarColaborador}
            iniciarEdicion={iniciarEdicion}
          />
        </div>
      </div>
    </div>
  );
}

export default App;