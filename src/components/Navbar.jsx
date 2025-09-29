import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar({ onCartClick, onSidebarClick }) {
  const [token, setToken] = useState(null);
  const navigate = useNavigate();
  const { cartItems } = useCart();

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  };

  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="sidebar-toggle-button" onClick={onSidebarClick}>
          ☰
        </button>
        <NavLink to="/" className="nav-link" activeClassName="active" exact>
          Inicio
        </NavLink>
      </div>
      <div className="navbar-right">
        {token ? (
          <>
            <button className="cart-icon-button" onClick={onCartClick}>
              🛒
              {totalItemsInCart > 0 && <span className="cart-item-count">{totalItemsInCart}</span>}
            </button>
            <button onClick={handleLogout} className="btn-logout">Cerrar Sesión</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-link" activeClassName="active">
              Login
            </NavLink>
            <NavLink to="/register" className="nav-link" activeClassName="active">
              Registrarse
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
