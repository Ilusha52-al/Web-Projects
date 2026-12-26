import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="demo">
      <h2>{count}</h2>
      <button onClick={() => setCount(count - 1)}>−</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
