import { useState } from "react";

export default function ContadorDeCafes() {
  const [cafes, setCafes] = useState(0);

  return (
    <div>
      <p>Cafés: {cafes}</p>
      <button type="button" onClick={() => setCafes((prev) => prev + 1)}>
        Tomar café
      </button>
    </div>
  );
}