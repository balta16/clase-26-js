const eventos = () => {
  /*
  Evento
    -> Mensaje que se origina en HTML y viaja por el arbol de nodos del DOM hasta que llega al Event Target
    -> El evento deja de recorrer el arbol de nodos cuando llega al Event Target



  Event Target === Elemento de HTML que disparo el evento
  */

  //document.querySelector("selector") -> Obtengo el primer elemento del arbol de nodos que coincida con el selector
  //document.querySelectorAll("selector") -> Obtengo una lista de nodos (array-like)
  const divs = document.querySelectorAll(".evento div");
  // console.log(divs);

  divs.forEach((objHTML) => {
    const capturing = true; // capturing - Los listeners se ejecutan en la bajada del evento
    const bubbling = false; // bubbling - Los listeners se ejecutan en la subida del evento (comportamiento por defecto)
    objHTML.addEventListener("click", cbEvento, bubbling);
  });

  /*
    Delegacion de objetos
  */
  const divDelegacion = document.querySelector(".delegacion");

  // divDelegacion.addEventListener("click", (e) => {
  //   if (e.target.className === "div-3") {
  //     console.log(
  //       `Hola te saluda ${e.target.className}, el evento click lo origino ${e.target.className}`
  //     );
  //   }
  // });

  document.body.addEventListener("click", (e) => {
    if (e.target.className === "div-3") {
      mostrarNombre();
    }
  });
};

function cbEvento(e) {
  console.log("Objeto HTML actual:", this); //¿En que objeto del arbol de nodos se esta ejecutando esta funcion?
  console.log(
    `Hola te saluda ${this.className}, el evento click lo origino ${e.target.className}`
  );
}
