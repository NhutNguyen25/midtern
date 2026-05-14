import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import RectangleForm from "./components/hinhchunhat.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RectangleForm />
  </StrictMode>
);
