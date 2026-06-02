// vite.config.js
import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    server: {
        port: 3000, // Forzamos a que corra en el puerto 3000
        open: true  // Abre el navegador automáticamente al ejecutar el comando
    },
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                semana1: resolve(__dirname, 'semanas/semana-01/index.html'),
                lab1a: resolve(__dirname, 'semanas/semana-01/lab-01a/index.html'),
                semana2: resolve(__dirname, 'semanas/semana-02/index.html'),
                lab2a: resolve(__dirname, 'semanas/semana-02/lab-02a/index.html'),
                semana3: resolve(__dirname, 'semanas/semana-03/index.html'),
                bootstrap: resolve(__dirname, 'semanas/semana-03/bootstrap/index.html'),
                tailwind: resolve(__dirname, 'semanas/semana-03/tailwind/index.html'),
                semana4: resolve(__dirname, 'semanas/semana-04/javascript-dom/index.html'),
                semanas57: resolve(__dirname, 'semanas/semana-05-07/index.html')
            }
        }
    }
});