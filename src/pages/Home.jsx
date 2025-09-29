import { useEffect, useState, useRef } from "react";
import "./Home.css";
import ProductList from "../components/ProductList";

function Home() {
  const [mensaje, setMensaje] = useState("");
  const homeRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch("http://localhost:4000/api/perfil", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setMensaje(data.mensaje))
        .catch(() => setMensaje("Error al cargar perfil"));
    }

    const handleMouseMove = (e) => {
      if (homeRef.current) {
        const { clientX, clientY } = e;
        homeRef.current.style.setProperty('--mouse-x', `${clientX}px`);
        homeRef.current.style.setProperty('--mouse-y', `${clientY}px`);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="home-container" ref={homeRef}>
      <div className="home-content">
        <h1 className="home-title">Ferretería "El Tornillo Feliz"</h1>
        <p className="home-message">{mensaje || "Bienvenido, inicia sesión para ver tu perfil."}</p>
      </div>
      <ProductList />
    </div>
  );
}

export default Home;
