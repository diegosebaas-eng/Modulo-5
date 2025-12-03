export class ComicLibrary {
  constructor(nombre = "Mi colección") {
    this.nombre = nombre;
    this.comics = [];
  }

  agregarComic(comic) {
    this.comics.push(comic);
  }

  buscarPorDibujante(nombre) {
    const q = nombre.toLowerCase();
    return this.comics.filter(c => c.dibujante.nombre.toLowerCase().includes(q));
  }

  buscarPorTitulo(titulo) {
    const q = titulo.toLowerCase();
    return this.comics.filter(c => c.titulo.toLowerCase().includes(q));
  }

  resumenJSON() {
    const resumen = {
      nombre: this.nombre,
      cantidad: this.comics.length,
      comics: this.comics.map(c => ({
        titulo: c.titulo,
        estilo: c.estilo,
        dibujante: c.dibujante.nombre
      }))
    };
    return JSON.stringify(resumen, null, 2);
  }
}