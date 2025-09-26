const executionContext = () => {
  /*
    En JS las funciones son objetos

    POO 
        -> Clases (plantillas)
            -> propiedades ("variables")
            -> metodos (funciones)
        -> Objetos (copias de las plantillas)
            -> Objeto HTML
            -> Objeto Array
            -> Objeto Event
            -> Objeto Window
            -> Objeto Function

    Contexto de ejecucion de las funciones
        -> ¿En que objeto se esta ejecuntando la funcion?
        -> this - herramienta que JS utiliza para identificar el contexto de ejecucion de la funcion
            -> Podemos pensar al this como una varibale que almacena la informacion del objeto en donde la funcion se esta ejecutando  
            -> Para entender que guarda usamos las "reglas del this"    
                -> Default this
                    -> Toda funcion almacena en this el objeto window
                -> Objeto contenedor
                    -> Si una funcion esta guardada en un objeto, el this de la funcion guarda el objeto que la contiene
    */
};

function miFn() {
  console.log(this);
}
miFn();

const miObj = {
  nombre: "Pepe",
  decirNombre() {
    console.log(`Mi nombre es ${this.nombre}`);
  },
  // decirNombre: function (){
  //}
};

miObj.decirNombre();
