import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <h2 style={{ color: "white", cursor: "pointer" }} onClick={() => navigate("/")}>My Blog</h2>
      <div>
        <NavLink to="/" end>Trang chủ</NavLink>
        <NavLink to="/create">Viết bài</NavLink>
      </div>
    </div>
  );
}

export default Navbar;
