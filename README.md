# Cinecat 🎬

## 1. Descripción del proyecto

Cinecat es un catálogo de películas desarrollado con HTML, CSS y JavaScript.

La aplicación permite visualizar películas en tarjetas, buscar por título, ordenar por diferentes criterios y añadir nuevas películas.

El proyecto es individual.

## 2. Campos de las películas

Cada película contiene los siguientes campos:

- `id`: identificador único de la película.
- `titulo`: título de la película.
- `director`: nombre del director.
- `anno`: año de estreno.
- `estreno`: fecha completa de estreno.
- `genero`: género cinematográfico.
- `duracion`: duración en minutos.

## 3. Sprint 0

En el Sprint 0 se ha realizado lo siguiente:

- Creación de dos listas de películas.
- Definición de los campos de cada película.
- Implementación de funciones para trabajar con los datos.
- Pruebas de las funciones por consola.

### Funciones implementadas

- `showItems(items)`: muestra las películas por consola.
- `filterByYear(items, desde, hasta)`: filtra películas por un rango de años.
- `countByCategory(items, genre)`: cuenta las películas de un género.
- `buscarPorTexto(items, text)`: busca películas por título sin distinguir mayúsculas y minúsculas.
- `annadir(items, item)`: añade una película y le asigna un identificador nuevo.
- `eliminarPorId(items, id)`: elimina una película por su identificador.

Estas funciones se hicieron en este sprint. En el Sprint 2 se han sustituido por los métodos de la clase `Catalogo`.

## 4. Sprint 1

En el Sprint 1 se ha creado la interfaz web de Cinecat utilizando HTML, CSS y JavaScript.

### Página web

- Creación de la estructura HTML.
- Creación de tarjetas para mostrar las películas.
- Aplicación de diferentes colores según el género.
- Visualización de los datos de cada película.
- Cálculo y visualización de estadísticas de las películas.

### Búsqueda y ordenación

- Buscador de películas por título.
- Búsqueda sin distinguir mayúsculas y minúsculas.
- Ordenación alfabética por título.
- Ordenación por duración.
- Ordenación por fecha de estreno.
- Posibilidad de buscar y ordenar al mismo tiempo.
- Resumen de cuántas películas se están mostrando.

### Cookies, fechas y validación

- Uso de cookies para guardar el último criterio de ordenación.
- Recuperación del orden seleccionado al recargar la página.
- Almacenamiento de fechas con formato `AAAA-MM-DD`.
- Visualización de las fechas en un formato más fácil de leer.
- Destacado de las películas estrenadas en los últimos 5 años.
- Formulario para añadir nuevas películas.
- Validación del título mediante una expresión regular.
- Avisos cuando los datos introducidos no son válidos.

### Funciones añadidas

- `estadisticas(lista)`: calcula las estadísticas de las películas.
- `pintarEstadisticas(lista)`: muestra las estadísticas en la página.
- `pintar(list)`: muestra las películas en tarjetas.
- `crearTarjeta(elemento)`: crea una tarjeta para cada película.
- `obtenerClaseGenero(genero)`: asigna una clase CSS según el género.
- `fechaLegible(texto)`: convierte la fecha a un formato legible.
- `ordenar(lista, criterio)`: ordena las películas según el criterio seleccionado.
- `actualizar()`: actualiza el listado, el resumen y las estadísticas.
- `pintarResumen(peliculasFiltradas)`: muestra cuántas películas aparecen.
- `guardarCookie(nombre, valor, dias)`: guarda una cookie.
- `leerCookie(nombre)`: recupera el valor de una cookie.
- `elegirOrden(nuevo)`: cambia el criterio de ordenación.
- `annadirPeliculaPorFormulario`: añade películas con el formulario. También se han hecho otras funciones auxiliares para reducir la lógica.

## 5. Sprint 2

En el Sprint 2 la página se ve casi igual que en el Sprint 1, pero el código se ha reorganizado por dentro: módulos, clases, estadísticas con métodos de array y carga de datos externos con `async/await`.

### Módulos

El HTML carga un solo script, `js/interfaz.js`, con `type="module"`. No hay ningún `onclick`: todos los eventos usan `addEventListener`.

- `js/peliculas.js`: la clase `Pelicula`.
- `js/catalogo.js`: la clase `Catalogo`, que gestiona la colección de películas.
- `js/logica.js`: funciones que no tocan la página (`obtenerClaseGenero`, `fechaLegible`, `annosDesde`, `ordenar`).
- `js/interfaz.js`: todo lo que pinta en la página y escucha eventos (tarjetas, resumen, estadísticas, formulario, buscador, botones de orden y cookie).

### Clases

- `Pelicula`: representa una película. Su constructor recibe un objeto de datos. Tiene getters y setters para todos sus campos, y el setter de `duracion` lanza un error si no es un número mayor que 0. Incluye el getter `duracionTexto` y el método `descripcion()`, que se usa en las tarjetas.
- `Catalogo`: contiene un array de instancias de `Pelicula`. Tiene métodos para añadir (`addPelicula`, `addPeliculas`), eliminar (`eliminar`), buscar (`buscarPorTexto`), listar (`listar`), obtener el último id (`lastId`) y calcular las estadísticas (`estadisticas`). Incluye el método estático `Catalogo.desdeDatos(datos)`, que crea un catálogo a partir del JSON.

Las clases y sus métodos están documentados con comentarios JSDoc.

### Estadísticas

Se calculan en `Catalogo.estadisticas()` con `map`, `filter` y `reduce`, sin bucles `for`. El panel de la página muestra: total de películas, duración total, duración media, película más larga, cuántas duran más de 120 minutos y los títulos.

### Datos

Las películas salen del fichero `datos/peliculas.json` y se cargan con `fetch`, `async/await` y `try/catch` al abrir la página. Mientras cargan aparece «Cargando...» y, si el fichero no llega, se muestra el mensaje «No se pudieron cargar las películas.» sin romper la página.

### Otros cambios

- Los valores fijos están en constantes (`RUTA_DATOS`, `NOMBRE_COOKIE`, `DIAS_COOKIE`, `DURACION_LARGA`...).
- Los errores de validación del modelo se capturan en la interfaz y se muestran al usuario con un aviso.
- Un género que no está en la lista ya no rompe la página: la tarjeta se muestra sin color.

## 6. Cómo ejecutar el proyecto

Para ejecutar Cinecat:

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir el archivo `index.html` con Live Server.
4. La aplicación se abrirá en el navegador.

Desde la página se pueden consultar las películas, buscarlas, ordenarlas y añadir nuevas.

No es necesario instalar Node.js para utilizar la interfaz web.

## 7. Uso de inteligencia artificial

Se ha utilizado inteligencia artificial como ayuda para redactar y organizar el README.

El código y su funcionamiento se han trabajado durante las sesiones del proyecto.