import fs from 'fs';

export function crearArchivo() {
    const contenido = "Inicio del registro de actividad\n";

    fs.writeFile('registro.txt', contenido, (err) => {
        if (err) console.error("Error:", err);
        else console.log("Archivo creado correctamente");
    });
}