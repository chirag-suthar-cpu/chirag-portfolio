// src/App.jsx
import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Certifications from "./pages/Certifications";
import Header from "./components/Header";

const App = () => {
  useEffect(() => {
    let lastY = window.pageYOffset;
    const header = document.querySelector(".header");
    if (!header) return;

    const onScroll = () => {
      const currentY = window.pageYOffset;
      if (currentY > lastY) header.classList.add("header--hidden");
      else header.classList.remove("header--hidden");
      lastY = currentY <= 0 ? 0 : currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/certifications" element={<Certifications />} />
      </Routes>
    </>
  );
};

export default App;
