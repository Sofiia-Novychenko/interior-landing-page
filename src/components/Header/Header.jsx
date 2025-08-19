// import clsx from "clsx";
import { NavLink } from "react-router-dom";
import Icon from "../Icon/Icon";
import Button from "../Button/Button";

// const buildLinkClass = ({ isActive }) => {
//   return clsx(css.link, isActive && css.active);
// };

function Header() {
  return (
    <header className="flex flex-row w-full justify-between h-25 bg-amber-200 items-center py-7.5 px-13.5">
      <a className="flex flex-row items-center font-bold text-4xl gap-1.25">
        <img
          src="/company-logo.png"
          width={50}
          height={32}
          alt="furniro company logo"
        />
        Furniro
      </a>
      <nav className="flex flex-row">
        <ul className="flex flex-row gap-18.75 justify-center items-center">
          <li>
            <NavLink to="/" className="">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className="">
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="">
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
      <ul className="flex flex-row gap-11.25 ">
        <li>
          <Button className="">
            <Icon name="person" className="size-7" />
          </Button>
        </li>
        <li>
          <Button className="">
            <Icon name="search" className="size-7" />
          </Button>
        </li>
        <li>
          <Button className="">
            <Icon name="heart" className="size-7 fill-amber-500" />
          </Button>
        </li>
        <li>
          <Button className="cursor">
            <Icon name="cart" className="size-7" />
          </Button>
        </li>
      </ul>
    </header>
  );
}

export default Header;
