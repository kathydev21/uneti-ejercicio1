const express = require('express');
const path = require('path');

const app = express();
const PUERTO = 3000;

// middleware para procesar datos de formularios html
app.use(express.urlencoded({ extended: false }));

// expone archivos estáticos de la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// ruta principal: carga la vista del formulario
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'formulario.html'));
});

// intercepta el envío del formulario y redirige con el dato en la url
app.post('/animal', (req, res) => {
    const nombreAnimal = req.body.nombreAnimal;

    // valida que el campo no esté vacío
    if (!nombreAnimal || nombreAnimal.trim() === '') {
        return res.redirect('/');
    }

    res.redirect(`/resultado?animal=${encodeURIComponent(nombreAnimal.trim())}`);
});

// ruta secundaria: envía la vista de resultado
app.get('/resultado', (req, res) => {
    const nombreAnimal = req.query.animal ? req.query.animal.toString() : null;

    if (!nombreAnimal || nombreAnimal.trim() === '') {
        return res.redirect('/');
    }

    res.sendFile(path.join(__dirname, 'views', 'resultado.html'));
});

// inicializa el servidor web
app.listen(PUERTO, () => {
    console.log(`servidor activo en http://localhost:${PUERTO}`);
});
