import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return <span className="Typewriter__wrapper">Software Development Engineer</span>;
  }
  return (
    <Typewriter
      options={{
        strings: [
          "Software Development Engineer"
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
