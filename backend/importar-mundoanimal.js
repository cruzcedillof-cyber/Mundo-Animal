
const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

async function importar() {
    let conexion;

    try {
        const archivo = path.join(
            process.env.USERPROFILE,
            "Downloads",
            "mundoanimal.sql"
        );

        let sql = fs.readFileSync(archivo, "utf8");

        // Agregar las claves primarias directamente al CREATE TABLE
        sql = sql.replace(
            /`id` int\(11\) NOT NULL,/g,
            "`id` int(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,"
        );

        // Eliminar las instrucciones posteriores que vuelven
        // a agregar las claves primarias y AUTO_INCREMENT.
        sql = sql.replace(
            /ALTER TABLE `articulos`\s+ADD PRIMARY KEY \(`id`\),/g,
            "ALTER TABLE `articulos`"
        );

        sql = sql.replace(
            /ALTER TABLE `fabricantes`\s+ADD PRIMARY KEY \(`id`\);/g,
            ""
        );

        sql = sql.replace(
            /ALTER TABLE `articulos`\s+MODIFY `id` int\(11\) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=\d+;/g,
            ""
        );

        // Evitar importar clientes si apareciera en el respaldo.
        sql = sql.replace(
            /CREATE TABLE `clientes`[\s\S]*?;\s*/g,
            ""
        );

        conexion = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT),
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            ssl: {
                ca: fs.readFileSync(
                    path.join(__dirname, "certs", "ca.pem")
                )
            },
            multipleStatements: true
        });

        console.log("Conectado a Aiven.");
        console.log("Importando fabricantes y articulos...");

        await conexion.query(sql);

        const [tablas] = await conexion.query("SHOW TABLES");

        console.log("IMPORTACIÓN EXITOSA");
        console.log("Tablas encontradas:", tablas);

    } catch (error) {
        console.error("ERROR AL IMPORTAR:", error.message);
    } finally {
        if (conexion) await conexion.end();
    }
}

importar();
