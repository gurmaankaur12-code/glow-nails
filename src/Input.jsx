import { useState } from "react";

function Input() {
  const [name, setName] = useState("");

  return (
    <>
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={() => alert(name)}>
        Show Name
      </button>
    </>
  );
}

export default Input;