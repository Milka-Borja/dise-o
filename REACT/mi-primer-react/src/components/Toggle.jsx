import { useState } from "react";

function ToggleText() {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar" : "Mostrar"}
      </button>

      {visible && <p>Este texto aparece y desaparece</p>}
    </div>
  );
}
export default ToggleText;