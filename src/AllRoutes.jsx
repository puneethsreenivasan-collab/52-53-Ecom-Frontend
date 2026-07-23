import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Mens from "./pages/Mens";
import Womens from "./pages/Womens";
import Kids from "./pages/Kids";
import Beauty from "./pages/Beauty";
import Bag from "./pages/Bag";
import GenZ from "./pages/GenZ";
import MensPro from "./pages/products/MensPro";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/mens" element={<Mens />} />
      <Route path="/womens" element={<Womens />} />
      <Route path="/kids" element={<Kids />} />
      <Route path="/beauty" element={<Beauty />} />
      <Route path="/bag" element={<Bag />} />
      <Route path="/genz" element={<GenZ />} />


      <Route path="/Products/Mens" element={<MensPro/>} />

    </Routes>
  );
};

export default AllRoutes;