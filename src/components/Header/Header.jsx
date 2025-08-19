import clsx from "clsx";
import { NavLink } from "react-router-dom";

const buildLinkClass = ({ isActive }) => {
  return clsx(css.link, isActive && css.active)
}

function Header() {
  return (
    <header>
      <nav>
        <a><svg><use></use></svg>Furniro</a>
        <ul>
          <li>
            <NavLink to="/" className="">Home</NavLink>
          </li>
          <li>
            <NavLink to="/shop" className="">Shop</NavLink>
          </li>
          <li>
            <NavLink to="/about" className="">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="">Contact</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

exNavLinkort default Header;
