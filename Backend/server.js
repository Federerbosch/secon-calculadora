const express = require('express'); //Crea el servidor web. Nos permite definir rutas (endpoints) y manejar peticiones HTTP (GET, POST, etc.)
const cors = require('cors'); //Permite que el frontend (que corre en otro puerto) pueda comunicarse con el backend
const { Pool } = require('pg'); //Es el cliente de PostgreSQL para Node.js. Nos permite conectar y hacer consultas a la base de datos

//Creamos la app express
const app = express(); // es nuestra aplicación web. Sobre ella vamos a definir los endpoints.
const port = 3000; //  es el puerto donde va a escuchar el servidor. Puerto 3000 es común para desarrollo.

// Conexión a PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost', // en tu mismo dispositivo
    database: 'secon_calculadora', //Base de datos creada
    password: 'bosch123',  // ⚠️ CAMBIÁ por tu contraseña
    port: 5432,
});

// Middlewares
app.use(cors());
app.use(express.json());

// ENDPOINT 1: Obtener todas las categorías
app.get('/api/categorias', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM categorias_ur ORDER BY id');
        res.json(result.rows);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error al obtener categorías' });
    }
});

// ENDPOINT 2: Calcular total UR y monto
app.post('/api/calcular', async (req, res) => {
    const { cantidades } = req.body;
    const VALOR_UR = 6657.50;
    
    try {
        const result = await pool.query('SELECT * FROM categorias_ur ORDER BY id');
        const categorias = result.rows;
        
        let totalUR = 0;
        for (let i = 0; i < categorias.length; i++) {
            const cantidad = parseInt(cantidades?.[i]) || 0;
            totalUR += cantidad * categorias[i].ur_por_unidad;
        }
        
        const monto = totalUR * VALOR_UR;
        
        res.json({
            total_ur: totalUR,
            monto: monto,
            monto_formateado: `$ ${monto.toLocaleString('es-AR')}`
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error al calcular' });
    }
});

// ENDPOINT 3: Test de conexión
app.get('/api/test', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({ message: 'Conexión exitosa', time: result.rows[0].now });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`✅ Servidor backend corriendo en http://localhost:${port}`);
    console.log(`📊 Probá: http://localhost:${port}/api/test`);
});