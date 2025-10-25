import React from "react";
import { BrowserRouter } from "react-router-dom";
import Router from "./router"; // import your custom Router component
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Router />
    </BrowserRouter>
  );
}

export default App;
