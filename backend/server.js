
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const conexion = require("./db");

const fabricantesRoutes = require("./routes/fabricantes");
const articulosRoutes = require("./routes/articulos");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// RUTAS
app.use("/api/fabricantes", fabricantesRoutes);
app.use("/api/articulos", articulosRoutes);

// INICIO
app.get("/", (req, res) => {
    res.json({ mensaje: "Bienvenido a Mundo Animal" });
});

// PRUEBA MYSQL
app.get("/api/prueba", async (req, res) => {
    try {
        const [resultado] = await conexion.query("SELECT 1 AS conexion");

        res.json({
            success: true,
            mensaje: "Conexión correcta con MySQL",
            resultado
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor MUNDO ANIMAL funcionando en puerto ${PORT}`);
});

