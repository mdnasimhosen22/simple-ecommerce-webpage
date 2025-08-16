// src/routes/AppRoutes.jsx
import { Routes, Route } from "react-router-dom";

// Simple page components
import Home from "../pages/Home.jsx";
import About from "../pages/About.jsx"; 
import Card from "../pages/Card.jsx"; 
import NotFound from "../pages/NotFund.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/cart" element={<Card />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
