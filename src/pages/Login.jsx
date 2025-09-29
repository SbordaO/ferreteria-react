import "./Form.css";
import { useState } from "react";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, password }),
      });

      if (!response.ok) throw new Error("Credenciales inválidas");

      const data = await response.json();
      localStorage.setItem("token", data.token);
      alert("Login exitoso 🚀");
      window.location.href = "/"; // redirige al Home
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input type="text" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder=" " />
            <label>Usuario</label>
          </div>
          <div className="input-group">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder=" " />
            <label>Contraseña</label>
          </div>
          <button type="submit" className="btn-submit">Entrar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
