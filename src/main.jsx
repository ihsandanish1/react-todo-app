import React from "react";

import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import TodoContextProvider from "./context/TodoContext.jsx";

// Find the root element in index.html (usually an element with id="root")
const container = document.getElementById("root");

// Create a root and render the App component inside it
const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <TodoContextProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TodoContextProvider>
  </React.StrictMode>,
);
