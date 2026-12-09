
const express = require("express");
const router = express.Router();
const conexion = require("../db");

// MOSTRAR ARTICULOS
router.get("/", async (req, res) => {
    try {
        const [datos] = await conexion.query(`
            SELECT a.*, f.nombre AS fabricante
            FROM articulos a
            INNER JOIN fabricantes f ON a.fabricante_id = f.id
            ORDER BY a.id DESC
        `);

        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GUARDAR ARTICULO
router.post("/", async (req, res) => {
    try {
        const {
            nombre,
            descripcion,
            precio,
            existencia,
            fabricante_id
        } = req.body;

        const [resultado] = await conexion.query(
            `INSERT INTO articulos
            (nombre, descripcion, precio, existencia, fabricante_id)
            VALUES (?, ?, ?, ?, ?)`,
            [nombre, descripcion, precio, existencia, fabricante_id]
        );

        res.status(201).json({
            success: true,
            mensaje: "Artículo guardado correctamente",
            id: resultado.insertId
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ACTUALIZAR ARTICULO
router.put("/:id", async (req, res) => {
    try {
        const {
            nombre,
            descripcion,
            precio,
            existencia,
            fabricante_id
        } = req.body;

        const [resultado] = await conexion.query(
            `UPDATE articulos
            SET nombre=?, descripcion=?, precio=?, existencia=?, fabricante_id=?
            WHERE id=?`,
            [
                nombre,
                descripcion,
                precio,
                existencia,
                fabricante_id,
                req.params.id
            ]
        );

        res.json({
            success: true,
            mensaje: "Artículo actualizado",
            affectedRows: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ELIMINAR ARTICULO
router.delete("/:id", async (req, res) => {
    try {
        const [resultado] = await conexion.query(
            "DELETE FROM articulos WHERE id=?",
            [req.params.id]
        );

        res.json({
            success: true,
            mensaje: "Artículo eliminado",
            affectedRows: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
