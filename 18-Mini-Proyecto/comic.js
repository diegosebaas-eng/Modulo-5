export class Comic {
  constructor(titulo, estilo, dibujante) {
    this.titulo = titulo;
    this.estilo = estilo;
    this.dibujante = dibujante;
    dibujante.cantidadDeComics++;
  }

  mostrar() {
    console.log(`${this.titulo} (${this.estilo}) por ${this.dibujante.nombre}`);
  }
}