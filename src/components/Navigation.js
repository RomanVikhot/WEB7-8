import React from "react";
import { Link } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  return (
    <nav className="nav">
      <Link to="/" className="nav-link">Головна</Link>
      <Link to="/catalog" className="nav-link">Каталог</Link>
      <Link to="/item/1" className="nav-link">Приклад товару</Link>
      <Link to="#" className="nav-link">Кошик</Link>
    </nav>
  );
}

export default Navigation;
