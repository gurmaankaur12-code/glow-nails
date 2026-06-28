import { useState } from "react";

function Increase() {
  const [count, setCount] = useState(0);

  function handleClick() {
    if (count === 0) {
      setCount(1);
    } else {
      setCount(0);
    }
  }

  return (
    <>
      <h1>Count: {count}</h1>

      <button onClick={handleClick}>
        Click Me
      </button>
    </>
  );
}

export default Increase;