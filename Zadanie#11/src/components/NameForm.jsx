import React, { useState } from "react";

export default function NameForm() {
  const [name, setName] = useState("Ilya");
  const [text, setText] = useState("Ilya");

  function handleSubmit(event) {
    event.preventDefault();
    setName(text.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Hello {name}</h2>
      <input aria-label="Имя" placeholder="Your name" value={text}
        onChange={event => setText(event.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
}
