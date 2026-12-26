import React from "react";

export default function Greeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return <h2>Good Morning</h2>;
  }
  if (hour < 18) {
    return <h2>Good Afternoon</h2>;
  }
  return <h2>Good Night</h2>;
}
