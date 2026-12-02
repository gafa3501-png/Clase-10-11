import { useState } from "react";
import "./App.css";
import Perfil from "./components/Perfil";
import TarjetaPelicula from "./components/TarjetaPelicula";
import Acordeon from "./components/Acordeon";
import Buscador from "./components/Buscador";
import ListaDeCompras from "./components/ListaDeCompras";
import Ficha from "./components/Ficha";
import ContadorDeVisitas from "./components/ContadorDeVisitas";
import ContadorDeCafes from "./components/ContadorDeCafes";

const peliculas = [
  { id: 1, titulo: "Interstellar", año: 2014, vista: false },
  { id: 2, titulo: "The Dark Knight", año: 2008, vista: true },
  { id: 3, titulo: "Inception", año: 2010, vista: false },
  { id: 4, titulo: "Oppenheimer", año: 2023, vista: true },
];

function App() {
  const [cuenta, setCuenta] = useState(0);

  return (
    <>
      {/* Ejercicio 2 */}
      <Perfil
        nombre="Axel"
        rol="Desarrollador"
        lenguajes={["JavaScript", "python", "CSS"]}
      />

      {/* Ejercicio 3 */}
      {peliculas.map((pelicula) => (
        <TarjetaPelicula
          key={pelicula.id}
          titulo={pelicula.titulo}
          año={pelicula.año}
          vista={pelicula.vista}
        />
      ))}

      {/* Ejercicio 5 - Toggle */}
      <Acordeon titulo="Titulo" contenido="Contenido" />

      {/* Ejercicio 6 - Input */}
      <h2>Buscador de Frutas:</h2>
      <Buscador />

      <Ficha nombre="Axel" rol="Desarrollador" />
      <Ficha nombre="Rodo" rol="Programadora" />
      <ContadorDeVisitas />
      <ContadorDeCafes />

      {/* Ejercicio 7 - Integrador (Lista de compras) */}
      <h2>Lista de Compras:</h2>
      <ListaDeCompras />

      {/* Ejercicio 4 */}
      <h2>Contador:</h2>
      <div>
        <p>{cuenta}</p>
        <button type="button" onClick={() => setCuenta((prev) => prev + 1)}>
          Sumar
        </button>
        <button
          type="button"
          onClick={() => setCuenta((prev) => (prev > 0 ? prev - 1 : 0))}
        >
          Restar
        </button>
        <button type="button" onClick={() => setCuenta(0)}>
          Reiniciar
        </button>
      </div>
    </>
  );
}

export default App;