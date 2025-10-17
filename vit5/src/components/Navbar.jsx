import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
   // fill in the rest here!
   // add Home and NotHome, including links (after routing established)
    <header className="navbar">
        <div className="navbar__inner">
            <Link to="/" className="navbar__brand">My Website</Link>

            <nav aria-label="Primary">
            <ul className="navbar__links">
                <li>
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                    "navlink" + (isActive ? " is-active" : "")
                    }
                >
                    Home
                </NavLink>
                </li>
                <li>
                <NavLink
                    to="/not-home"
                    className={({ isActive }) =>
                    "navlink" + (isActive ? " is-active" : "")
                    }
                >
                    Not Home
                </NavLink>
                </li>
            </ul>
            </nav>
        </div>
        </header>
  );
};

export default Navbar;
// Always export your components so they can be imported in other files
