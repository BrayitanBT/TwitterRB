const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
const port = 3001;

// Middleware para parsear JSON
app.use(express.json());

// Configura la conexión a MySQL
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'twitterrb'
});

// Conectar a la base de datos
connection.connect(error => {
    if (error) {
        console.error('Error al conectar a la base de datos:', error);
        return;
    }
    console.log('Conectado a MySQL');
    });

// -------------------------Rutas API------------------------------

/*-------Crear Usuario-----------*/ 

app.post('/usuarios', (req, res) => {
    const { Nombre, Usuario, Correo, Contraseña } = req.body;
    // Primero, busca si ya existe un usuario con mismo Usuario o Correo
    const checkQuery = 'SELECT * FROM Usuario WHERE Usuario = ? OR Correo = ? LIMIT 1';

    connection.query(checkQuery, [Usuario, Correo], (err, results) => {
    if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Error al verificar usuario' });
    }

    if (results.length > 0) {
      // Ya existe usuario o correo
        return res.status(409).json({ error: 'El nombre de usuario o correo ya está registrado' });
    }

    // Si no existe, insertar nuevo usuario
    const insertQuery = 'INSERT INTO Usuario (Nombre, Usuario, Correo, Contraseña) VALUES (?, ?, ?, ?)';

    connection.query(insertQuery, [Nombre, Usuario, Correo, Contraseña], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Error al crear usuario' });
        }
        res.status(201).json({ message: 'Usuario creado' });
        });
    });
});


/*-------Iniciar Sesion-----------*/ 
app.post('/login', (req, res) => {
    const { Correo, Contraseña } = req.body;
    const query = 'SELECT * FROM Usuario WHERE Correo = ? LIMIT 1';

    connection.query(query, [Correo], (err, results) => {
    if (err) {
        return res.status(500).json({ error: 'Error en la consulta' });
    }
    if (results.length === 0) {
        return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
    }

    const usuario = results[0];

    // Comparar contraseña sin hashing (texto plano)
    if (usuario.Contraseña.toString() !== Contraseña.toString()) {
        return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
    }

    // Login exitoso
    res.json({ message: 'Login exitoso', usuario: { id: usuario.Id_usuario, nombre: usuario.Nombre } });
    });
});


/*-------Crear Post-----------*/ 
app.post('/post', (req, res) => {
    const { UsuarioId_usuario, Descripcion, Fecha } = req.body;
    const query = `INSERT INTO post (UsuarioId_usuario, Descripcion, Fecha) VALUES (?, ?, ?)`;

    connection.query(query, [UsuarioId_usuario, Descripcion, Fecha], (err, results) => {
        if (err) {
            console.error('Error al crear post:', err);
            return res.status(500).json({ error: 'Error al crear post' });
        }
        res.status(201).json({ message: 'Post creado', id: results.insertId });
    });
});


/*-------Obtener Posts-----------*/ 
app.get('/posts', (req, res) => {
    const query = `
        SELECT p.Id_post, p.Descripcion, p.Fecha, u.Nombre, u.Usuario, u.Correo
        FROM post p
        INNER JOIN Usuario u ON p.UsuarioId_usuario = u.Id_usuario
        ORDER BY p.Fecha DESC
    `;

    connection.query(query, (err, results) => {
        if (err) {
            console.error('Error al obtener posts:', err);
            return res.status(500).json({ error: 'Error al obtener posts' });
        }

        res.json(results); 
    });
});


// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
