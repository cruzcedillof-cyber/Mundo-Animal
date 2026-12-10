
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const conexion = require("./db");

const fabricantesRoutes = require("./routes/fabricantes");
const articulosRoutes = require("./routes/articulos");

const app = express();

const origenesPermitidos = [
  "https://mundo-animal-web-mx.netlify.app",
  "http://localhost:5173",
  "http://127.0.0.1:5173"
];

app.use(cors({
  origin: function (origin, callback) {
    // Permite herramientas sin origen y los dominios autorizados
    if (!origin || origenesPermitidos.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origen no autorizado: " + origin));
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false
}));

app.options(/.*/, cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// COMPROBAR QUE EL SERVIDOR FUNCIONA
app.get("/", (req, res) => {
  res.json({
    success: true,
    mensaje: "Servidor Mundo Animal funcionando correctamente"
  });
});

// COMPROBAR MYSQL
app.get("/api/prueba", async (req, res) => {
  try {
    const [resultado] = await conexion.query("SELECT 1 AS conexion");

    res.json({
      success: true,
      mensaje: "Conexión correcta con MySQL",
      resultado
    });
  } catch (error) {
    console.error("Error MySQL:", error.message);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// RUTAS
app.use("/api/fabricantes", fabricantesRoutes);
app.use("/api/articulos", articulosRoutes);

// ERROR GENERAL
app.use((error, req, res, next) => {
  console.error("Error del servidor:", error.message);

  res.status(500).json({
    success: false,
    error: error.message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`MUNDO ANIMAL funcionando en puerto ${PORT}`);
});
