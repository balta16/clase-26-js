const regExp = () => {
  /*
    Regular expresion (expresion regular)
        => Es una herramineta que permite identificar estructuras de texto
        => Objeto RegExp

    */

  const regExpNum = /[A-z ]{2,50}/g;
  console.log(regExpNum.test("gwgwgw")); // true
  console.log(regExpNum.test("123")); // false
};
