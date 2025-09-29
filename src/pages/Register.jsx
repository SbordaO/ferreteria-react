import "./Form.css";
import { useState } from "react";

function Register() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al registrarse");
      }

      alert("Usuario registrado con éxito. Ahora puedes iniciar sesión.");
      window.location.href = "/login"; // redirige al login
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2>Registrarse</h2>
        <form onSubmit={handleRegister}>
          <div className="input-group">
            <input type="text" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder=" " />
            <label>Usuario</label>
          </div>
          <div className="input-group">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder=" " />
            <label>Contraseña</label>
          </div>
          <button type="submit" className="btn-submit">Crear Cuenta</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
