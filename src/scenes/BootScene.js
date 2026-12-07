import Phaser from 'phaser';
import { IMAGE_FILES, AUDIO_FILES, AVAILABLE } from '../assets.js';
import { createMissingTextures } from '../placeholders.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    for (const key of AVAILABLE) {
      if (IMAGE_FILES[key]) this.load.image(key, IMAGE_FILES[key]);
      if (AUDIO_FILES[key]) this.load.audio(key, AUDIO_FILES[key]);
    }
    // 파일 이름을 잘못 적어도 게임은 도형으로 계속 돌아가게 한다
    this.load.on('loaderror', (file) => console.warn('[assets] 불러오기 실패:', file.key));
  }

  create() {
    createMissingTextures(this);
    this.scene.start('Start');
  }
}
