import React from "react";
import ReactDOM from "react-dom/client";

// const ReactElement = React.createElement(
//   "div",
//   { className: "container" },
//   React.createElement(
//     "a",
//     { href: "https://google.com", target: "_blank" },
//     "Click to visit Google"
//   )
// );

const ReactElement=React.createElement(
  "a",
  { href: "https://google.com", target: "_blank"},
  "CLick here to visit Google"
)

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(ReactElement);


