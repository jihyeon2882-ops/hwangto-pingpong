import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages는 https://<계정>.github.io/<레포>/ 아래에서 열리므로 상대 경로로 빌드한다
  base: './',
  build: {
    // Phaser 자체가 1MB 정도라 기본 경고 기준(500kB)을 올린다
    chunkSizeWarningLimit: 1500,
  },
});
