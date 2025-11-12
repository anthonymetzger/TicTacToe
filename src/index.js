//imports stuff from react and react-dom/client, as well as the styles from css and the App itself
//since app.js's default funciton is 'Square', it is immediately called upon when imported. (to my knowledge)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
