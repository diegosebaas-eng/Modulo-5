class motos{
    constructor(marca,precio){
        this.marca = marca;
        this.precio = precio;
    }
    mostrarInfo(){
        console.log(`${this.marca}: $${this.precio}`);

    }
}

const m1 = new motos ("Honda", 10000);
const m2 = new motos ("Yamaha",12000);

m1.mostrarInfo();
m2.mostrarInfo();


//Cree la plantilla para el objeto,clase motos.
//Le damos propiedades (marca,precio) con el conecto "constructor".
