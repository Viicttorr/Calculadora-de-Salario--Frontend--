import React, { useEffect, useRef } from "react";

function FormularioColaborador(props) {
  const nombreRef = useRef();
  const apellidoRef = useRef();
  const rentaBrutaRef = useRef();
  const fechaIngresoRef = useRef();

  useEffect(function () {
    if (props.modoEdicion && props.colaboradorEditando) {
      nombreRef.current.value = props.colaboradorEditando.nombre;
      apellidoRef.current.value = props.colaboradorEditando.apellido;
      rentaBrutaRef.current.value = props.colaboradorEditando.rentaBruta;
      fechaIngresoRef.current.value = props.colaboradorEditando.fechaIngreso;
    }
  }, [props.modoEdicion, props.colaboradorEditando]);

  function validarTexto(texto) {
    return /^[a-zA-Z" "]+$/.test(texto);
  }

  function validarNumero(valor) {
    return /^[0-9]+(\.[0-9]+)?$/.test(valor) && parseFloat(valor) > 0;
  }

  function calcularDescuentos(rentaBruta) {
    const salud = rentaBruta * 0.07;
    const afp = rentaBruta * 0.13;
    const rentaLiquida = rentaBruta - salud - afp;
    return { salud, afp, rentaLiquida };
  }

  function calcularAntiguedad(fecha) {
    const fechaIngreso = new Date(fecha);
    const hoy = new Date();
    let antiguedad = hoy.getFullYear() - fechaIngreso.getFullYear();
    const mes = hoy.getMonth() - fechaIngreso.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaIngreso.getDate())) {
      antiguedad--;
    }
    return antiguedad;
  }

  function manejarFormulario(evento) {
    evento.preventDefault();

    const nombre = nombreRef.current.value.trim();
    const apellido = apellidoRef.current.value.trim();
    const rentaBruta = parseFloat(rentaBrutaRef.current.value);
    const fechaIngreso = fechaIngresoRef.current.value;

    if (!nombre || !apellido || !rentaBruta || !fechaIngreso) {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (!validarTexto(nombre) || !validarTexto(apellido)) {
      alert("Nombre y apellido solo deben contener letras");
      return;
    }

    if (!validarNumero(rentaBruta)) {
      alert("Renta bruta debe ser un número positivo");
      return;
    }

    const descuentos = calcularDescuentos(rentaBruta);
    const antiguedad = calcularAntiguedad(fechaIngreso);

    const colaborador = {
      id: props.modoEdicion ? props.colaboradorEditando.id : Date.now(),
      nombre: nombre,
      apellido: apellido,
      rentaBruta: rentaBruta,
      salud: descuentos.salud,
      afp: descuentos.afp,
      rentaLiquida: descuentos.rentaLiquida,
      fechaIngreso: fechaIngreso,
      antiguedad: antiguedad,
    };

    if (props.modoEdicion) {
      props.actualizarColaborador(colaborador);
    } else {
      props.agregarColaborador(colaborador);
    }

    evento.target.reset();
  }

  return (
    <form onSubmit={manejarFormulario} className="border p-3 rounded shadow-sm">
      <div className="mb-3">
        <label className="form-label">Nombre</label>
        <input type="text" ref={nombreRef} className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label">Apellido</label>
        <input type="text" ref={apellidoRef} className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label">Renta Bruta</label>
        <input type="number" step="0.01" ref={rentaBrutaRef} className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label">Fecha de Ingreso</label>
        <input type="date" ref={fechaIngresoRef} className="form-control" />
      </div>
      <button type="submit" className="btn btn-primary w-100">
        {props.modoEdicion ? "Actualizar Colaborador" : "Agregar Colaborador"}
      </button>
    </form>
  );
}

export default FormularioColaborador;