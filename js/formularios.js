const formularios = () => {
  /*
        Eventos de formulario
            => Recoleccion de datos
                -> Evento Input - Se dispara cada vez que el usuario escribe en el elemento input
                    -> Valida el texto en "caliente"
                -> Evento Change - Se dispara cuando cambia el valor almacenado en value
                    -> Valida el texto en "frio"
            => Envio de datos
                -> Evento Submit
    */
  const form = document.getElementById("miForm");
  //Objeto global dentro de la funcion
  const input = {
    nombre: "",
    email: "",
  };
  //Tomar los datos
  form.addEventListener("input", (e) => {
    const target = e.target;

    switch (target.name) {
      case "nombre":
        // Validar el nombre
        validateName(target);
        break;
      case "email":
        // Validar el email
        validateEmail(target);
        break;
    }
  });
  //Enviar los datos
  form.addEventListener("submit", (e) => {
    e.preventDefault(); //Evita que se realice el comportamiento por defecto

    if (!input.name || !input.email) {
      console.log("Campos vacios, ingrese los datos correctamente");
      return; // early return === dejar de ejecutar la funcion porque no tiene sentido seguir ejecutando lo que viene abajo
    }

    //Logica de envio del formulario
  });

  function validateName(target) {
    const name = target.name; // Identifico al input
    const value = target.value; // Recolecto el texto escrito
    const regPalabras = /^[a-zA-Z\u00C0-\u017F\s]+$/g;
    const ok = regPalabras.test(value);

    if (!value) {
      target.classList.remove("error");
      target.classList.remove("ok");
      return; // early return === dejar de ejecutar la funcion porque no tiene sentido seguir ejecutando lo que viene abajo
    }

    if (ok) {
      target.classList.add("ok");
      target.classList.remove("error");
    } else {
      target.classList.add("error");
      target.classList.remove("ok");
    }
  }
  function validateEmail(target) {
    const name = target.name; // Identifico al input
    const value = target.value; // Recolecto el texto escrito
    const regPass =
      /^(?=.{8,}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])(?!.*\s).*/;
  }
};
