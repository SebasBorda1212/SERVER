import http from 'http';
import { crearArchivo } from './crear.js';
import { leerArchivo } from './leer.js';
import { agregarRegistro } from './modificar.js';
import { eliminarArchivo } from './borrar.js';

const server = http.createServer((req, res) => {

    if (req.url === '/crear') {
        crearArchivo();
        res.end("Archivo creado");

    } else if (req.url === '/leer') {
        leerArchivo();
        res.end("Archivo leído (mira la consola)");

    } else if (req.url === '/modificar') {
        agregarRegistro("Nuevo registro agregado");
        res.end("Registro agregado");

    } else if (req.url === '/borrar') {
        eliminarArchivo();
        res.end("Archivo borrado");

    } else {
        res.end("Ruta no encontrada");
    }

});

server.listen(3000, () => {
    console.log(`Servidor en http://localhost:3000`);
});