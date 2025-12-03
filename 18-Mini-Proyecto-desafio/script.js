//  Clase Dibujante
// Nombre
//  Clase Comic



//----------------------------------------


class Dibujante {
  constructor(nombre) {
    this.nombre = nombre;
    this.cantidadDeComics = 0;
  }
}

class Comic {
  constructor(titulo, estilo, dibujante) {
    this.titulo = titulo;
    this.estilo = estilo;
    this.dibujante = dibujante;
    dibujante.cantidadDeComics++; // sumamos al dibujante
  }

  mostrar() {
    console.log(`${this.titulo} (${this.estilo}) por ${this.dibujante.nombre}`);
  }
}

// Ejemplo de uso
const dib1 = new Dibujante("Chanty");
const com1 = new Comic("Comic infantil", "cartoon", dib1);

com1.mostrar(); // Comic infantil (cartoon) por Chanty
console.log(`Total de cómics de ${dib1.nombre}: ${dib1.cantidadDeComics}`); // Total de cómics de Chanty: 1