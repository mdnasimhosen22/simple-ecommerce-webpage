import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavigationBar.jsx";
import AppRoutes from "./AppRoutes/AppRoutes.jsx";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      {/* NavBar সব পেজের উপরে  */}
      <NavBar />
      <AppRoutes/>
    </BrowserRouter>
  );
}

export default App;
