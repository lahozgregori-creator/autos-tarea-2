// 1. Objeto literal
const autoPrincipal = {
    marca: "Toyota",
    modelo: "Corolla",
    ruedas: 4,

    arrancar(){
        console.log(`${this.marca}: Arrancó`)
    },

    frenar(){
        console.log(`${this.marca}: Frenó`)
    }
}

console.log("Auto antes de modificar:")
console.log(autoPrincipal)

autoPrincipal.marca = "Honda"

console.log("Auto después de modificar:")
console.log(autoPrincipal)


// 3. Función constructora
function Auto(a, b, c, d){

    this.marca = a
    this.modelo = b
    this.ruedas = c
    this.year = d

    this.arrancar = function(){
        console.log(`${this.marca}: Arrancó`)
    }

    this.frenar = function(){
        console.log(`${this.marca}: Frenó`)
    }
}


// 4. Crear objetos
const auto1 = new Auto("Toyota","Corolla",4,2022)
const auto2 = new Auto("Honda","Civic",4,2023)
const auto3 = new Auto("Ford","Focus",4,2021)


// 5. Arreglo
const autos = [auto1, auto2, auto3]


// 6. Ejecutar métodos
auto1.arrancar()
auto1.frenar()

auto2.arrancar()
auto2.frenar()


// 7. Mostrar arreglo
console.log("Listado de autos:")
console.log(autos)