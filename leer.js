import fs from 'fs';

export function leerArchivo() {
    fs.readFile('registro.txt', 'utf8', (err, data) => {
        if (err) {
            console.error("Error al leer archivo:", err);
        } else {
            console.log("Contenido del archivo:\n", data);
        }
    });
}
