import fs from 'fs';

export function agregarRegistro(texto) {
    fs.appendFile('registro.txt', texto + "\n", (err) => {
        if (err) {
            console.error("Error al agregar registro:", err);
        } else {
            console.log("Registro agregado correctamente");
        }
    });
}
