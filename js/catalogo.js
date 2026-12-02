import { Pelicula } from "./peliculas.js";

/**
 * Gestiona una colección de películas.
 */
export class Catalogo {

    /**
     * Crea un catálogo vacío.
     */
    constructor() {
        this.catalogoPeliculas = [];
    }

    /**
     * Devuelve el número de películas del catálogo.
     * @returns {number} El total de películas.
     */
    get getTotal() {
        return this.catalogoPeliculas.length;
    }

    /**
     * Busca el id más alto del catálogo.
     * @returns {number} El id máximo, o 0 si está vacío.
     */
    lastId() {
        let maxId = 0;
        this.catalogoPeliculas.forEach(v => {
            if (v.id > maxId) maxId = v.id;
        });
        return maxId;
    }

    /**
     * Devuelve una copia del listado de películas.
     * @returns {Pelicula[]} Las películas del catálogo.
     */
    listar() {
        return [...this.catalogoPeliculas];
    }

    /**
     * Añade una película al catálogo.
     * @param {Pelicula} item - La película a añadir.
     */
    annadir(item) {
        this.catalogoPeliculas.push(item);
    }


    /**
     * Añade una película al catálogo.
     * @param {Pelicula} pelicula - La película a añadir.
     */
    addPelicula(pelicula) {
        this.catalogoPeliculas.push(pelicula)
    }

    /**
     * Añade varias películas al catálogo.
     * @param {Pelicula[]} peliculas - Las películas a añadir.
     */
    addPeliculas(peliculas) {
        this.catalogoPeliculas.push(...peliculas);
    }

    /**
     * Elimina la película que tiene el id indicado.
     * @param {number} id - El id de la película a eliminar.
     * @returns {boolean} true si se eliminó, false si no existe.
     */
    eliminar(id) {
        const indice = this.catalogoPeliculas.findIndex(p => p.id === id);

        if (indice === -1) {
            return false;
        }

        this.catalogoPeliculas.splice(indice, 1);
        return true;
    }

    /**
     * Busca las películas cuyo título contiene un texto, sin distinguir mayúsculas.
     * @param {string} text - Lo que se busca.
     * @returns {Pelicula[]} Las películas que lo contienen.
     */
    buscarPorTexto(text) {
        const textMinus = text.toLowerCase();
        return this.catalogoPeliculas.filter(v => v.titulo.toLowerCase().includes(textMinus));
    }

    /**
     * Crea un catálogo a partir de un array de objetos con datos de películas.
     * @param {Object[]} datos - Los datos de cada película.
     * @returns {Catalogo} El catálogo con las películas creadas.
     */
    static desdeDatos(datos) {
        const nuevoCatalogo = new Catalogo();

        datos.forEach(dato => {
            nuevoCatalogo.addPelicula(new Pelicula(dato));
        });

        return nuevoCatalogo;
    }



    /**
     * Muestra las estadísticas generales de las películas.
     * @returns {Object|null} Estadísticas del catálogo o null si está vacío.
     */
    estadisticas() {

        if (this.catalogoPeliculas.length === 0) {
            return null;
        }

        // Duración total de todas las películas.
        const duracionTotal = this.catalogoPeliculas.reduce(
            (suma, pelicula) => suma + pelicula.duracion, 0
        );

        // Duración media.
        const media = duracionTotal / this.catalogoPeliculas.length;

        // Película de mayor duración.
        const peliculaMasLarga = this.catalogoPeliculas.reduce(
            (max, pelicula) =>
                pelicula.duracion > max.duracion ? pelicula : max
        );

        // Número de películas de más de 120 minutos.
        const peliculasLargas = this.catalogoPeliculas.filter(
            pelicula => pelicula.duracion > 120
        ).length;

        // Títulos de todas las películas.
        const nombres = this.catalogoPeliculas.map(
            pelicula => pelicula.titulo
        );

        return {
            total: this.catalogoPeliculas.length,
            duracionTotal: duracionTotal,
            media: media.toFixed(1),
            maximo: `${peliculaMasLarga.titulo} (${peliculaMasLarga.duracion} min)`,
            peliculasLargas: peliculasLargas,
            nombres: nombres
        };
    }



}
