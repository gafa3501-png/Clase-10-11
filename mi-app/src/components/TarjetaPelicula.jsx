export default function TarjetaPelicula({ titulo, año, vista }) {
  return (
    <article>
      <h3>
        {titulo} {vista && "✓"}
      </h3>
      <p>Año: {año}</p>
    </article>
  );
}