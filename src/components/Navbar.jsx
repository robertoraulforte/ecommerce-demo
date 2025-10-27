import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="navbar">
    <Link to="/">Inicio</Link>
    <Link to="/cart">Carrito</Link>
  </nav>
);

export default Navbar;
