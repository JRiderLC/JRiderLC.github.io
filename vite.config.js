import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // El repositorio JRiderLC.github.io publica en la raíz del dominio.
  // Si usas otro nombre de repositorio, cambia '/' por '/NOMBRE-REPO/'.
  base: '/',
  plugins: [react()],
});
