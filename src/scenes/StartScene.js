import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from '../config.js';
import { loadBest } from '../storage.js';
import { track, EVENTS } from '../analytics.js';
import { addText, addButton } from '../ui.js';

export class StartScene extends Phaser.Scene {
  constructor() {
    super('Start');
  }

  create() {
    const cx = GAME_WIDTH / 2;
    this.add.image(0, 0, 'bg_livingroom').setOrigin(0).setDisplaySize(GAME_WIDTH, GAME_HEIGHT);

    if (this.textures.exists('title_logo')) {
      this.add.image(cx, 130, 'title_logo').setDisplaySize(300, 100);
    } else {
      addText(this, cx, 110, '황토', 44, COLORS.accent);
      addText(this, cx, 160, '탁구공 잡기', 34);
    }

    const hwangto = this.add.image(cx, 300, 'hwangto_idle').setDisplaySize(150, 150);
    this.tweens.add({ targets: hwangto, y: 290, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    addText(this, cx, 410, `최고 점수  ${loadBest()}`, 20);

    addButton(this, cx, 480, '시작', () => {
      track(EVENTS.START);
      this.scene.start('Game');
    });

    addText(this, cx, 550, '손가락으로 황토를 움직여요', 16, '#7a6656');
    addText(this, cx, 575, 'PC는 ← → 키', 13, '#a08f80');
  }
}
