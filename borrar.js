import fs from 'fs';

export function eliminarArchivo() {
    fs.unlink('registro.txt', (err) => {
        if (err) {
            console.error("Error al borrar archivo:", err);
        } else {
            console.log("Archivo eliminado correctamente");
        }
    });
}
