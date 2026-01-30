import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";


const Navbar = () => {
  return (
    <nav>
      <Link to={"/html"}>HTML</Link>
      <Link to={"/css"}>CSS</Link>
      <Link to={"/javascript"}>JavaScript</Link>
    </nav>
  );
};

export default Navbar;
