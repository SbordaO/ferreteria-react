const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "clave_super_secreta"; // en producción usar variable de entorno

// Simulación de base de datos (usuarios en memoria)
let usuarios = [];

// Registro de usuario
app.post("/api/register", async (req, res) => {
  const { usuario, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  usuarios.push({ usuario, password: hashedPassword });

  res.status(201).json({ mensaje: "Usuario registrado" });
});

// Login
app.post("/api/login", async (req, res) => {
  const { usuario, password } = req.body;

  const user = usuarios.find((u) => u.usuario === usuario);
  if (!user) return res.status(400).json({ error: "Usuario no encontrado" });

  const passwordOk = await bcrypt.compare(password, user.password);
  if (!passwordOk) return res.status(400).json({ error: "Contraseña incorrecta" });

  const token = jwt.sign({ usuario }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

// Ruta protegida de ejemplo
app.get("/api/perfil", (req, res) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "Falta token" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Token inválido" });

    res.json({ mensaje: `Bienvenido ${decoded.usuario}` });
  });
});

app.listen(4000, () => {
  console.log("API corriendo en http://localhost:4000");
});
