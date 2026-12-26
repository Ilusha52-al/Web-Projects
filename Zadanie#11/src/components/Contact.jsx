import React from "react";

export default function Contact(props) {
  return (
    <div className="contact">
      <img src={props.photo} alt={props.name} />
      <div>
        <h3>{props.name}</h3>
        <p>{props.phone}</p>
        <p>{props.email}</p>
      </div>
    </div>
  );
}
