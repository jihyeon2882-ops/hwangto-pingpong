import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS, SHORTS_URL } from '../config.js';
import { loadBest, saveBestIfHigher } from '../storage.js';
import { track, EVENTS } from '../analytics.js';
import { addText, addButton } from '../ui.js';

export class ResultScene extends Phaser.Scene {
  constructor() {
    super('Result');
  }

  create({ score, caught, missed }) {
    const cx = GAME_WIDTH / 2;
    const isNewBest = saveBestIfHigher(score);
    track(EVENTS.FINISH, { score, caught, missed });

    this.add.image(0, 0, 'bg_livingroom').setOrigin(0).setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
    this.add.rectangle(cx, 300, 300, 380, 0xffffff, 0.85).setStrokeStyle(2, 0xe8d5bf);

    addText(this, cx, 150, '끝!', 30);
    addText(this, cx, 215, `${score}점`, 52, COLORS.accent);
    if (isNewBest) addText(this, cx, 262, '최고 기록!', 18, COLORS.warning);

    addText(this, cx, 310, `최고 점수  ${loadBest()}`, 18);
    addText(this, cx, 345, `받은 공 ${caught}개 · 놓친 공 ${missed}개`, 16, '#7a6656');

    this.add.image(cx, 420, 'hwangto_catch').setDisplaySize(90, 90);

    // '다시 하기'는 시작 화면을 건너뛰고 바로 게임으로
    addButton(this, cx, 530, '다시 하기', () => {
      track(EVENTS.RETRY);
      this.scene.start('Game');
    });

    const hasShorts = Boolean(SHORTS_URL);
    addButton(
      this,
      cx,
      596,
      hasShorts ? '황토 쇼츠 보러 가기' : '황토 쇼츠 (준비 중)',
      () => {
        track(EVENTS.SHORTS_CLICK);
        window.open(SHORTS_URL, '_blank', 'noopener');
      },
      { width: 240, height: 44, disabled: !hasShorts },
    );
  }
}
