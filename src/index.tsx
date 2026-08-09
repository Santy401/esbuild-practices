import { createRoot } from "react-dom/client";
import { App } from "./components/app.js";

const root = createRoot(document.getElementById("app")!);

root.render(<App message="Hola Mundo"/>);