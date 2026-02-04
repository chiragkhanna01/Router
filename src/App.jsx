import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import About from "./About";
import Product from "./Product";
import NotFound from "./NotFound";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/about" element={<About />} />
      <Route path="/product/:id" element={<Product />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
export default App;
