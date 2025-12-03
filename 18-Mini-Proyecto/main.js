import { Dibujante } from "./dibujante.js";
import { Comic } from "./comic.js";
import { ComicLibrary } from "./comicLibrary.js";

const chanty = new Dibujante("Chanty");
const com1 = new Comic("Comic infantil", "cartoon", chanty);
const com2 = new Comic("Aventura épica", "fantasy", chanty);

const coleccion = new ComicLibrary("Colección de Chanty");
coleccion.agregarComic(com1);
coleccion.agregarComic(com2);

console.log(coleccion.buscarPorDibujante("chant"));
console.log(coleccion.resumenJSON());