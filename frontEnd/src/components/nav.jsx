import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Nav() {
  return (
    <nav className="bg-luxury-cream border-b border-luxury-goldLight">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">


          <Link
            to="/"
            className="flex items-center font-heading text-2xl tracking-wide text-luxury-brown hover:text-luxury-gold transition"
          >
            <img src={logo} alt="Chai Culture Logo" className="h-10 w-auto mr-2" />
            Chai Culture
          </Link>


          <ul className="hidden md:flex space-x-8 font-body text-lg">
            {["Home", "About", "Shop", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-luxury-brown hover:text-luxury-gold transition"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
