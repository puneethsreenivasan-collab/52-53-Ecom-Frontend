import React from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Nav";
import AllRoutes from "./AllRoutes";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AllRoutes />
    </BrowserRouter>
  );
}

export default App;