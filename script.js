console.log("Hola mundo");

const nombre = "Gali";
let apellido = "Osorio";

console.log(nombre);
console.log(apellido);

// nombre = "Crhistian";
apellido = "Figueroa";

console.log(apellido);

//Objetos de JavaScript
const persona = {
    nombre : "Jose",
    apellido : "Sanchez",
    edad : 18,
    apodos : [ "Pepito", "Chucho", "Pepo"]
};
persona.apellido = "Osorio Benitez";
console.log(persona.apellido);
console.log("=================Fin de objetos=================");

//Funciones Java
//function saludar (nombre){
  //  return "Hola" + nombre;
//}

//const saludar = (nombre) =>{
//    return "Hola" + nombre;
//}

const saludar = nombre =>
     "Hola " + nombre;



const saludo = saludar(persona.apellido);// =="Hola Gali"
console.log(saludo);
console.log("=================Fin Funciones=================");

//Listas
const listaNumeros = [
    5, 10, 3, 8, 9   
];
console.log(listaNumeros);

listaNumeros[3] = 7;
console.log(listaNumeros);

const numerosMultiplicados = listaNumeros.map(
    numeroEnelqueVoy => {
        return numeroEnelqueVoy * 3;
    }
);
console.log(numerosMultiplicados);

const numerosEnObjetos = listaNumeros.map(
    (numeroEnelqueVoy) =>{
        return{
            valor: numeroEnelqueVoy
        };
    }
);
console.log(numerosEnObjetos);


//Funcion filter
const numerosX = [90, 70, 30, 10, 50];
const numerosFiltrados = numerosX.filter(
    numX => numX > 50
    
);

console.log(numerosFiltrados);

const personas = [
    {
        nombre : "Gali", edad : 18
    },
    {
        nombre : "Lea", edad : 19
    },
    {
        nombre : "Osorio", edad : 16
    },
];

const personasMayores = personas.filter(
    (personaX) => {
        return personaX.edad > 17; 
    }
);
console.log(personasMayores);

//Funcion reduce

const numerosY = [3, 6, 9, 12, 16];
const sumaNum = numerosY.reduce(
    (variablePersistente, elemento) => 
        variablePersistente + elemento
    ,
    0
)
console.log(sumaNum);