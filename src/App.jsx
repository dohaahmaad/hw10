import React from "react";

function Greeting({ name = "John" }) {
  return (
    <h2>
      Hello, {name}! Welcome to the React training.
    </h2>
  );
}

export default Greeting;