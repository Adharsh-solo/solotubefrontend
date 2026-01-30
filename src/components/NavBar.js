import React, { useState } from "react";
import logo from "../assets/logo.png";
import search from "../assets/search.png";
import heart from "../assets/heart.png";
import menu from "../assets/list.png";
import "./NavBar.css";

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="navbar">
        <div className="navleft">
          <img src={logo} alt="logo" />
        </div>

        <div className="navcentre">
          <ul>
            <li>HOME</li>
            <li>TV SHOWS</li>
            <li>MOVIES</li>
            <li>NEW & POPULAR</li>
          </ul>
        </div>

        <div className="navright">
          {/* Desktop only */}
          <img src={search} alt="search" className="desktop-only" />
          <img src={heart} alt="favourite" className="desktop-only" />

          {/* Mobile hamburger */}
          <img
            src={menu}
            alt="menu"
            className="hamburger"
            onClick={() => setOpen(!open)}
          />
        </div>
      </div>

      {open &&
        <div className={`mobile-menu ${open ? "active" : ""}`}>
          <ul>
            <li>HOME</li>
            <li>TV SHOWS</li>
            <li>MOVIES</li>
            <li>NEW & POPULAR</li>

            {/* Icons inside menu */}
            <li className="mobile-icons">
              <img src={search} alt="search" />
              <img src={heart} alt="favourite" />
            </li>
          </ul>
        </div>
}
    </>
  );
}

export default NavBar;
