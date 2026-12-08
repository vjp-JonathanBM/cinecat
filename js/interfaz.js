import { obtenerClaseGenero } from "./logica.js";
import { fechaLegible } from "./logica.js";
import { annosDesde } from "./logica.js";
import { ordenar } from "./logica.js";
import { Pelicula } from "./peliculas.js";

import { Catalogo, DURACION_LARGA } from "./catalogo.js";

const ANNOS_RECIENTE = 5;
const PATRON_TITULO = /^[a-zA-ZÁÉÍÓÚÜáéíóúüñÑ0-9 :.,'!?-]{2,50}$/;
const RUTA_DATOS = "datos/peliculas.json";
const NOMBRE_COOKIE = "orden";
const DIAS_COOKIE = 30;
const CRITERIO_INICIAL = "ninguno";

const buscador = document.querySelector("#buscador");
const estadoCarga = document.querySelector("#estadoCarga");

let catalogo = null;
let textoBuscado = "";
let criterio = leerCookie(NOMBRE_COOKIE) ?? CRITERIO_INICIAL;

/**
 * Comprueba que los datos del formulario son válidos y avisa si no lo son.
 * @param {Object} datos - Datos leídos del formulario.
 * @returns {boolean} true si son válidos, false si no.
 */
function validarFormulario(datos) {
  if (!PATRON_TITULO.test(datos.titulo)) {
    alert("El título debe tener entre 2 y 50 caracteres y no contener símbolos.");
    return false;
  }

  if (datos.estreno === "") {
    alert("Selecciona una fecha de estreno.");
    return false;
  }

  return true;
}

/**
 * Lee el formulario, valida los datos y añade la película al catálogo.
 * @returns {void} No devuelve nada.
 */
function annadirPeliculaPorFormulario() {
  if (catalogo === null) return;

  const datos = extraerFormulario();
  if (!validarFormulario(datos)) return;

  try {
    const nuevaPelicula = new Pelicula({ ...datos, id: catalogo.lastId() + 1 });
    catalogo.addPelicula(nuevaPelicula);
  } catch (error) {
    alert(error.message);
    return;
  }

  alert("Película añadida correctamente");
  limpiarFormulario();
  actualizar();
}

/**
 * Guarda una cookie.
 * @param {string} nombre - Nombre de la cookie.
 * @param {string} valor - Valor que se guarda.
 * @param {number} dias - Días que dura la cookie.
 * @returns {void} No devuelve nada.
 */
function guardarCookie(nombre, valor, dias) {
  const segundos = dias * 24 * 60 * 60;
  const texto = encodeURIComponent(valor);
  document.cookie = `${nombre}=${texto}; max-age=${segundos}; path=/`;
}

/**
 * Lee una cookie.
 * @param {string} nombre - Nombre de la cookie.
 * @returns {string|null} El valor guardado, o null si no existe.
 */
function leerCookie(nombre) {
  const partes = document.cookie.split("; ");
  for (const parte of partes) {
    const [clave, valor] = parte.split("=");
    if (clave === nombre) {
      return decodeURIComponent(valor);
    }
  }
  return null;
}

/**
 * Lee los campos del formulario de alta.
 * @returns {Object} Los datos de la película escritos en el formulario.
 */
function extraerFormulario() {
  return {
    titulo: document.querySelector("#nuevoTitulo").value,
    director: document.querySelector("#nuevoDirector").value,
    duracion: Number(document.querySelector("#nuevaDuracion").value),
    genero: document.querySelector("#nuevoGenero").value,
    estreno: document.querySelector("#nuevoEstreno").value,
    anno: Number(document.querySelector("#nuevoEstreno").value.slice(0, 4))
  };
}

/**
 * Vacía los campos del formulario de alta.
 * @returns {void} No devuelve nada.
 */
function limpiarFormulario() {
  document.querySelector("#nuevoTitulo").value = "";
  document.querySelector("#nuevoGenero").value = "";
  document.querySelector("#nuevoDirector").value = "";
  document.querySelector("#nuevaDuracion").value = "";
  document.querySelector("#nuevoEstreno").value = "";
}

/**
 * Crea una tarjeta HTML para una película.
 * @param {Pelicula} elemento - La película a mostrar.
 * @returns {HTMLElement} La tarjeta creada.
 */
function crearTarjeta(elemento) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta");

  const claseGenero = obtenerClaseGenero(elemento.genero);
  if (claseGenero !== "") {
    tarjeta.classList.add(claseGenero);
  }

  const titulo = document.createElement("h3");
  titulo.textContent = elemento.titulo;

  const parrafo = document.createElement("p");

  parrafo.textContent = elemento.descripcion();

  const fecha = document.createElement("p");
  fecha.classList.add("fecha");
  fecha.textContent = fechaLegible(elemento.estreno);

  if (annosDesde(elemento.estreno) < ANNOS_RECIENTE) {
    tarjeta.classList.add("reciente");
  }

  tarjeta.append(titulo, parrafo, fecha);

  return tarjeta;

}

/**
 * Muestra las tarjetas de las películas.
 * @param {Pelicula[]} list - Películas a pintar.
 * @returns {void} No devuelve nada.
 */
function pintar(list) {
  const article = document.querySelector("#listado");
  article.replaceChildren();
  for (const film of list) {
    article.append(crearTarjeta(film));
  }
}

/**
 * Muestra el número de películas encontradas.
 * @param {Pelicula[]} peliculasFiltradas - Películas que se están mostrando.
 * @returns {void} No devuelve nada.
 */
function pintarResumen(peliculasFiltradas) {
  const resumenP = document.querySelector(".resumen");

  if (peliculasFiltradas.length > 0) {
    resumenP.textContent = "Mostrando " + peliculasFiltradas.length + " de " + catalogo.getTotal;
  } else {
    resumenP.textContent = "No hay peliculas que contengan << " + textoBuscado + ">>.";
  }
}


/**
 * Muestra las estadísticas en la página.
 * @returns {void} No devuelve nada.
 */
function pintarEstadisticas() {

  const panel = document.querySelector("#estadisticas");

  // Vacía el panel antes de actualizarlo.
  panel.replaceChildren();

  // Obtiene las estadísticas del catálogo.
  const datos = catalogo.estadisticas();

  // Si no hay películas, muestra un aviso.
  if (datos === null) {
    const aviso = document.createElement("li");
    aviso.textContent = "No hay películas para mostrar.";
    panel.append(aviso);
    return;
  }

  // Líneas que se mostrarán en el panel.
  const lineas = [
    `Películas: ${datos.total}`,
    `Duración total: ${datos.duracionTotal} min`,
    `Duración media: ${datos.media} min`,
    `Película más larga: ${datos.maximo}`,
    `Películas de más de ${DURACION_LARGA} minutos: ${datos.peliculasLargas}`,
    `Títulos: ${datos.nombres.join(", ")}`
  ];

  // Crea un li por cada estadística.
  lineas.forEach(linea => {
    const li = document.createElement("li");
    li.textContent = linea;
    panel.append(li);
  });
}


/**
 * Busca, ordena y vuelve a pintar tarjetas, resumen y estadísticas.
 * @returns {void} No devuelve nada.
 */
function actualizar() {

  // Esperamos a que lleguen los datos.
  if (catalogo === null) {
    return;
  }

  const encontradas = catalogo.buscarPorTexto(textoBuscado);
  const ordenadas = ordenar(encontradas, criterio);

  pintar(ordenadas);
  pintarResumen(ordenadas);
  pintarEstadisticas();
}


/**
 * Cambia el criterio de ordenación y lo guarda en una cookie.
 * @param {string} nuevo - "titulo", "duracion" o "estreno".
 * @returns {void} No devuelve nada.
 */
function elegirOrden(nuevo) {
  criterio = nuevo;

  guardarCookie(NOMBRE_COOKIE, criterio, DIAS_COOKIE);
  actualizar();
}

/**
 * Pide el fichero JSON y devuelve la lista de películas.
 * @returns {Promise<Object[]>} Los datos de las películas.
 */
async function cargarPeliculas() {
  const respuesta = await fetch(RUTA_DATOS);

  if (!respuesta.ok) {
    throw new Error("Error " + respuesta.status);
  }

  return await respuesta.json();
}

/**
 * Carga los datos avisando al usuario del estado.
 * @returns {Promise<void>} No devuelve nada.
 */
async function iniciar() {
  estadoCarga.textContent = "Cargando...";

  try {
    const lista = await cargarPeliculas();
    catalogo = Catalogo.desdeDatos(lista);
    estadoCarga.textContent = "";
    actualizar();
  } catch (error) {
    console.error("Error al cargar las películas:", error);
    estadoCarga.textContent = "No se pudieron cargar las películas.";
  }
}

iniciar();

document.querySelector("#anadirPelicula")
  .addEventListener("click", () =>
    annadirPeliculaPorFormulario());

buscador.addEventListener("input", () => {
  textoBuscado = buscador.value;
  actualizar();
});

document.querySelector("#ordenTitulo")
  .addEventListener("click", () => elegirOrden("titulo"));

document.querySelector("#ordenDuracion")
  .addEventListener("click", () => elegirOrden("duracion"));

document.querySelector("#ordenEstreno")
  .addEventListener("click", () => elegirOrden("estreno"));