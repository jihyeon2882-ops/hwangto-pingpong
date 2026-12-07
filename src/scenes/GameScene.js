import Phaser from 'phaser';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  FLOOR_Y,
  ROUND_SECONDS,
  TIMER_WARNING_SECONDS,
  HWANGTO,
  BALL_TYPES,
  STAGES,
  COLORS,
} from '../config.js';
import { addText } from '../ui.js';

const SIDE_MARGIN = 24; // 공이 화면 가장자리에 너무 붙어 나오지 않게

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  create() {
    // 한 판의 상태. '다시 하기'로 들어오면 create()가 다시 불려 초기화된다.
    this.score = 0;
    this.caught = 0;
    this.missed = 0;
    this.elapsed = 0; // 지난 시간 (초)
    this.spawnTimer = 0;
    this.stunnedUntil = 0;
    this.targetX = GAME_WIDTH / 2;
    this.balls = [];
    this.finished = false;

    this.add.image(0, 0, 'bg_livingroom').setOrigin(0).setDisplaySize(GAME_WIDTH, GAME_HEIGHT);

    this.hwangto = this.add
      .image(GAME_WIDTH / 2, HWANGTO.y, 'hwangto_idle')
      .setDisplaySize(HWANGTO.size, HWANGTO.size)
      .setDepth(10);

    this.scoreText = addText(this, 0, 28, '', 22).setOrigin(0, 0.5).setX(16).setDepth(20);
    this.timeText = addText(this, 0, 28, '', 22).setOrigin(1, 0.5).setX(GAME_WIDTH - 16).setDepth(20);
    this.stageText = addText(this, GAME_WIDTH / 2, 28, '', 14, '#a08f80').setDepth(20);
    this.updateHud();

    this.setupInput();
  }

  setupInput() {
    // 화면 아무 곳이나 누른 채 움직이면 황토가 손가락 x를 따라간다
    const follow = (pointer) => {
      if (pointer.isDown) this.targetX = pointer.x;
    };
    this.input.on('pointerdown', follow);
    this.input.on('pointermove', follow);
    this.cursors = this.input.keyboard?.createCursorKeys();
  }

  update(time, deltaMs) {
    if (this.finished) return;
    const dt = deltaMs / 1000;

    this.elapsed += dt;
    if (this.elapsed >= ROUND_SECONDS) {
      this.finishRound();
      return;
    }

    this.moveHwangto(time, dt);
    this.spawnBalls(dt);
    this.updateBalls(time, dt);
    this.updateHud();
  }

  currentStage() {
    // fromSec가 elapsed 이하인 구간 중 가장 마지막 것
    return STAGES.filter((s) => this.elapsed >= s.fromSec).at(-1);
  }

  moveHwangto(time, dt) {
    if (time < this.stunnedUntil) return; // 브로콜리 먹고 멈칫하는 중

    if (this.cursors?.left.isDown) this.targetX = this.hwangto.x - HWANGTO.keyboardSpeed * dt;
    else if (this.cursors?.right.isDown) this.targetX = this.hwangto.x + HWANGTO.keyboardSpeed * dt;

    const half = HWANGTO.size / 2;
    this.targetX = Phaser.Math.Clamp(this.targetX, half, GAME_WIDTH - half);
    this.hwangto.x = Phaser.Math.Linear(this.hwangto.x, this.targetX, HWANGTO.followLerp);
  }

  spawnBalls(dt) {
    const stage = this.currentStage();
    this.spawnTimer += dt;
    if (this.spawnTimer < stage.spawnEvery) return;
    this.spawnTimer -= stage.spawnEvery;

    const count = Phaser.Math.Between(1, stage.maxPerSpawn);
    const speed = FLOOR_Y / stage.fallSeconds; // px/초
    let lastX = null;
    for (let i = 0; i < count; i++) {
      // 두 개가 같이 떨어질 때는 너무 겹치지 않게 최소 80px 떨어뜨린다
      let x;
      do {
        x = Phaser.Math.Between(SIDE_MARGIN, GAME_WIDTH - SIDE_MARGIN);
      } while (lastX !== null && Math.abs(x - lastX) < 80);
      lastX = x;
      this.spawnBall(x, speed, i * 0.15);
    }
  }

  spawnBall(x, speed, delaySec) {
    const type = pickWeighted(BALL_TYPES);
    const ball = this.add.image(x, -type.size - delaySec * speed, type.key).setDisplaySize(type.size, type.size);
    ball.setData({ type, speed });
    this.balls.push(ball);
  }

  updateBalls(time, dt) {
    const mouthTop = HWANGTO.y - HWANGTO.size * 0.35;
    const mouthBottom = HWANGTO.y + HWANGTO.size * 0.2;

    this.balls = this.balls.filter((ball) => {
      ball.y += ball.getData('speed') * dt;

      const inMouth =
        ball.y >= mouthTop && ball.y <= mouthBottom && Math.abs(ball.x - this.hwangto.x) <= HWANGTO.catchHalfWidth;
      if (inMouth) {
        this.onCatch(ball, time);
        return false;
      }
      if (ball.y >= FLOOR_Y) {
        this.onMiss(ball);
        return false;
      }
      return true;
    });
  }

  onCatch(ball, time) {
    const type = ball.getData('type');
    this.score = Math.max(0, this.score + type.points);
    ball.destroy();

    if (type.stun) {
      this.stunnedUntil = time + HWANGTO.stunMs;
      this.hwangto.setTint(0x99cc88);
      this.time.delayedCall(HWANGTO.stunMs, () => this.hwangto.clearTint());
    } else {
      this.caught += 1;
      this.hwangto.setTexture('hwangto_catch');
      this.time.delayedCall(150, () => this.hwangto.setTexture('hwangto_idle'));
      if (this.cache.audio.exists('sfx_catch')) this.sound.play('sfx_catch');
    }

    this.popText(this.hwangto.x, HWANGTO.y - HWANGTO.size / 2, type.points);
  }

  onMiss(ball) {
    const type = ball.getData('type');
    if (!type.stun) this.missed += 1; // 브로콜리를 피한 건 놓친 게 아님

    // 바닥에 한 번 튕긴 뒤 사라진다
    ball.y = FLOOR_Y;
    this.tweens.add({
      targets: ball,
      y: FLOOR_Y - 30,
      alpha: 0,
      duration: 300,
      ease: 'Quad.out',
      onComplete: () => ball.destroy(),
    });
  }

  popText(x, y, points) {
    const label = points > 0 ? `+${points}` : `${points}`;
    const color = points > 0 ? COLORS.accent : COLORS.warning;
    const t = addText(this, x, y, label, 20, color).setDepth(30);
    this.tweens.add({ targets: t, y: y - 40, alpha: 0, duration: 600, onComplete: () => t.destroy() });
  }

  updateHud() {
    const remaining = Math.max(0, Math.ceil(ROUND_SECONDS - this.elapsed));
    this.scoreText.setText(`점수 ${this.score}`);
    this.timeText.setText(`${remaining}초`);
    this.timeText.setColor(remaining <= TIMER_WARNING_SECONDS ? COLORS.warning : COLORS.text);
    this.stageText.setText(this.currentStage().label);
  }

  finishRound() {
    this.finished = true;
    this.scene.start('Result', { score: this.score, caught: this.caught, missed: this.missed });
  }
}

/** weight 비율대로 하나를 고른다. */
function pickWeighted(items) {
  const total = items.reduce((sum, it) => sum + it.weight, 0);
  let r = Math.random() * total;
  for (const it of items) {
    r -= it.weight;
    if (r < 0) return it;
  }
  return items[0];
}
