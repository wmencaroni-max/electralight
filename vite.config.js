import { defineConfig } from 'vite';

export default defineConfig({
  // Caminhos relativos: funciona no GitHub Pages (usuario.github.io/electralight/) e em domínio próprio
  base: './',
  server: {
    port: 5173,
    // Evita que o servidor caia no Windows quando imagens são copiadas para a pasta
    watch: { ignored: ['**/public/images/**'] },
  },
});
