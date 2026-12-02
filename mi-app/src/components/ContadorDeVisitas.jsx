import { useState } from "react";

export default function ContadorDeVisitas() {
  const [visitas, setVisitas] = useState(0);

  return (
    <div>
      <p>Visitas: {visitas}</p>
      <button type="button" onClick={() => setVisitas((prev) => prev + 1)}>
        Registrar visita
      </button>
    </div>
  );
}