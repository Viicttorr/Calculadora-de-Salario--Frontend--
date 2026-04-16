import React from "react";

function ListaColaboradores(props) {
  return (
    <div>
      <div className="mb-3">
        <input
          type="text"
          placeholder="Buscar colaborador..."
          className="form-control"
          value={props.filtroBusqueda}
          onChange={function (evento) {
            props.setFiltroBusqueda(evento.target.value);
          }}
        />
      </div>
      <div className="list-group">
        {props.colaboradores.map(function (colaborador) {
          return (
            <div key={colaborador.id} className="list-group-item d-flex justify-content-between align-items-start">
              <div>
                <h6>{colaborador.nombre} {colaborador.apellido}</h6>
                <small>Renta Bruta: ${colaborador.rentaBruta}</small><br />
                <small>Salud: ${colaborador.salud.toFixed(2)}</small><br />
                <small>AFP: ${colaborador.afp.toFixed(2)}</small><br />
                <small>Renta Líquida: ${colaborador.rentaLiquida.toFixed(2)}</small><br />
                <small>Fecha Ingreso: {colaborador.fechaIngreso}</small><br />
                <small>Antigüedad: {colaborador.antiguedad} años</small>
              </div>
              <div className="btn-group">
                <button
                  onClick={function () {
                    props.iniciarEdicion(colaborador);
                  }}
                  className="btn btn-warning btn-sm"
                >
                  Editar
                </button>
                <button
                  onClick={function () {
                    props.eliminarColaborador(colaborador.id);
                  }}
                  className="btn btn-danger btn-sm"
                >
                  Eliminar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ListaColaboradores;