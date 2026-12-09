
const express = require("express");
const router = express.Router();
const conexion = require("../db");

// MOSTRAR FABRICANTES
router.get("/", async (req, res) => {
    try {
        const [datos] = await conexion.query(
            "SELECT * FROM fabricantes ORDER BY id DESC"
        );

        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GUARDAR FABRICANTE
router.post("/", async (req, res) => {
    try {
        const { nombre, telefono, correo, direccion } = req.body;

        if (!nombre || !telefono || !correo || !direccion) {
            return res.status(400).json({
                success: false,
                mensaje: "Todos los campos son obligatorios"
            });
        }

        const [resultado] = await conexion.query(
            `INSERT INTO fabricantes
            (nombre, telefono, correo, direccion)
            VALUES (?, ?, ?, ?)`,
            [nombre, telefono, correo, direccion]
        );

        res.status(201).json({
            success: true,
            mensaje: "Fabricante guardado correctamente",
            id: resultado.insertId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// ACTUALIZAR FABRICANTE
router.put("/:id", async (req, res) => {
    try {
        const { nombre, telefono, correo, direccion } = req.body;

        const [resultado] = await conexion.query(
            `UPDATE fabricantes
            SET nombre=?, telefono=?, correo=?, direccion=?
            WHERE id=?`,
            [nombre, telefono, correo, direccion, req.params.id]
        );

        res.json({
            success: true,
            mensaje: "Fabricante actualizado",
            affectedRows: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ELIMINAR FABRICANTE
router.delete("/:id", async (req, res) => {
    try {
        const [resultado] = await conexion.query(
            "DELETE FROM fabricantes WHERE id=?",
            [req.params.id]
        );

        res.json({
            success: true,
            mensaje: "Fabricante eliminado",
            affectedRows: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
