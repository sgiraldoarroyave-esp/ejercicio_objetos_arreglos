// let nombre = prompt("Ingrese un nombre: ")
// let persona = {
//     nombre: nombre,
//     edad: 34,
//     profesion: "Desarrollador",
//     salario: 1400000,
//     trabajar: function () {
//         console.log("Estoy trabajando...")
//     },
//     pasatiempos: ["Escuchar musica", "Comprar Zapatos", "Viajar cada mes"],
//     tieneEmpleo: true,
//     ubicacion: {
//         latitud: 132423423452345,
//         longitud: 3412341234123412,
//         direccion: {
//             pais: "Colombia",
//             descripcion: {
//                 calle: 10,
//                 carrera: 10
//             }
//         }
//     }
// }
// console.log(persona)
// console.log(persona.ubicacion.direccion.pais)
// console.log(persona.pasatiempos[2])
// persona.trabajar()

// function validarMayoriaEdad() {
//     if (persona.edad >= 18) {
//         console.log("La persona es mayor de edad");
//     }
// }
// validarMayoriaEdad()


// let marca = prompt("Ingrese la marca del celular...")
// let memoria = prompt("Ingrese el almacenamiento...")
// let camara = prompt("Ingrese la resolución de la camara principal...")


// let celular = {
//     marca: marca,
//     memoria: memoria,
//     camara: camara
// }

// console.log(celular)

let estudiantes = []

/* Funcion regular declarativa */
function registrarEstudiante(){
    let nombre = prompt("Ingrese el nombre del estudiante")
    let documento = prompt("Ingrese el docuemtno del estudiantes")
    let nota = prompt("Ingrese la nota del estudiante")
    let estudiante = (nombre, documento, nota)
    estudiantes.push(estudiante)
}

/* Funcion flecha */
let buscarEstudiante = () => {

}

function filtrarEstudiantesGanaron(){

}

function filtrarEstudiantesPlanMejoramiento(){

}

function filtrarEstudiantesPerdieron(){

}

let repetir = true
while(repetir){
    let opcion = prompt("Selecciona: \n 1 - Registrar estudiante \n 2 - Buscar estudiante \n 3 - Listar los que ganaron \n 4 - Listar los que perdieron \n 5 - Listar los que tienen plan \n 6 - Salir")
    switch(opcion){
        case "1":
            registrarEstudiante()
            break;
        case "6":
            repetir = false
            break;
    }
}