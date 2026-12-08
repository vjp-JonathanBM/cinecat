// Devuelve la clase CSS correspondiente al género.
export function obtenerClaseGenero(genero) {
  switch (genero.toLowerCase()) {
    case "acción":
      return "tarjeta-accion";

    case "comedia":
      return "tarjeta-comedia";

    case "terror":
      return "tarjeta-terror";

    case "romance":
      return "tarjeta-romance";

    case "drama":
      return "tarjeta-drama";

    case "ciencia ficción":
      return "tarjeta-ciencia-ficcion";

    case "animación":
      return "tarjeta-animacion";

    case "deportes":
      return "tarjeta-deportes";

    case "crimen":
      return "tarjeta-crimen";

    case "aventura":
      return "tarjeta-aventura";

    default:
      return "";
  }
}

// Convierte una fecha de texto en un objeto Date.
function crearFecha(texto) {
  return new Date(texto + "T00:00");
}

// Muestra la fecha en un formato legible.
export function fechaLegible(texto) {
  return crearFecha(texto).toLocaleDateString("es-ES",
    { day: "numeric", month: "long", year: "numeric" });
}

// Comprueba los años que han pasado desde la fecha que le pasamos
export function annosDesde(texto) {
  const fecha = crearFecha(texto);
  const hoy = new Date();

  let annos = hoy.getFullYear() - fecha.getFullYear();

  const aniversario = new Date(hoy.getFullYear(), fecha.getMonth(), fecha.getDate());

  if (hoy < aniversario) annos--;

  return annos;
}

// Ordena una copia sin modificar la lista original.
export function ordenar(lista, criterio) {
  const copia = [...lista];
  if (criterio === "titulo") {
    copia.sort((a, b) =>
      a.titulo.localeCompare(b.titulo));
  } else if (criterio === "duracion") {
    copia.sort((a, b) => a.duracion - b.duracion);
  }
  else if (criterio === "estreno") {
    copia.sort((a, b) => crearFecha(b.estreno) - crearFecha(a.estreno));
  }
  return copia;
}