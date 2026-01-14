function Titulo() {
  // codigo jsx -> react.createElement
  const nombre = "Tom";
  if (nombre) {
    return <h1>Hola, {nombre}</h1>;
  }
  return <h1>Bienvenido a mi app {nombre}</h1>;
}
export default Titulo;
