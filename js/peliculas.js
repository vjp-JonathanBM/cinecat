/**
 * Representa una película del catálogo.
 */
export class Pelicula {
    /**
     * Crea una película a partir de un objeto con sus datos.
     * @param {Object} pelicula - Datos de la película (id, titulo, director, anno, estreno, genero, duracion).
     */
    constructor (pelicula) {
        this.id = pelicula.id;
        this.titulo = pelicula.titulo;
        this.director = pelicula.director;
        this.anno = pelicula.anno;
        this.estreno = pelicula.estreno;
        this.genero = pelicula.genero;
        this.duracion = pelicula.duracion;
    }

    /**
     * Devuelve el id de la película.
     * @returns {number} El id.
     */
    get id() {
        return this._id;
    }

    /**
     * Asigna el id de la película.
     * @param {number} id - El nuevo id.
     */
    set id(id) {
        this._id = id;
    }

    /**
     * Devuelve el título de la película.
     * @returns {string} El título.
     */
    get titulo() {
        return this._titulo;
    }

    /**
     * Asigna el título de la película.
     * @param {string} titulo - El nuevo título.
     */
    set titulo(titulo) {
        this._titulo = titulo;
    }

    /**
     * Devuelve el director de la película.
     * @returns {string} El director.
     */
    get director() {
        return this._director;
    }

    /**
     * Asigna el director de la película.
     * @param {string} director - El nuevo director.
     */
    set director(director) {
        this._director = director;
    }

    /**
     * Devuelve el año de la película.
     * @returns {number} El año.
     */
    get anno() {
        return this._anno;
    }

    /**
     * Asigna el año de la película.
     * @param {number} anno - El nuevo año.
     */
    set anno(anno) {
        this._anno = anno;
    }

    /**
     * Devuelve la fecha de estreno en formato AAAA-MM-DD.
     * @returns {string} La fecha de estreno.
     */
    get estreno() {
        return this._estreno;
    }

    /**
     * Asigna la fecha de estreno.
     * @param {string} estreno - La fecha en formato AAAA-MM-DD.
     */
    set estreno(estreno) {
        this._estreno = estreno;
    }

    /**
     * Devuelve el género de la película.
     * @returns {string} El género.
     */
    get genero() {
        return this._genero;
    }

    /**
     * Asigna el género de la película.
     * @param {string} genero - El nuevo género.
     */
    set genero(genero) {
        this._genero = genero;
    }

    /**
     * Devuelve la duración en minutos.
     * @returns {number} La duración.
     */
    get duracion() {
        return this._duracion;
    }

    /**
     * Asigna la duración en minutos y lanza un error si no es un número mayor que 0.
     * @param {number} duracion - Duración en minutos.
     */
    set duracion(duracion) {
        if (typeof duracion !== "number" || duracion <= 0) {
            throw new Error(`Duración no válida en «${this.titulo}»: ${duracion}`);
        }

        this._duracion = duracion;
    }

    /**
     * Devuelve la duración en formato legible, por ejemplo "2 h 15 min".
     * @returns {string} La duración como texto.
     */
    get duracionTexto() {
        const horas = Math.floor(this.duracion / 60);
        const minutos = this.duracion % 60;

        if (horas === 0) {
            return `${minutos} min`;
        }

        if (minutos === 0) {
            return `${horas} h`;
        }

        return `${horas} h ${minutos} min`;
    }

    /**
     * Genera una descripción con título, año, director, género y duración.
     * @returns {string} La descripción de la película.
     */
    descripcion() {
        return `${this.titulo} (${this.anno}) - Director: ${this.director} - Género: ${this.genero} - Duración: ${this.duracionTexto}`;
    }

}
