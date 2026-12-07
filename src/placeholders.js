// 그림 파일이 아직 없을 때 쓰는 도형 그림(플레이스홀더).
// public/assets/ 에 같은 이름의 PNG를 넣으면 자동으로 그 그림이 쓰이고, 여기 코드는 건너뛴다.

import { GAME_WIDTH, GAME_HEIGHT, FLOOR_Y } from './config.js';

const FUR = 0xe8b07a; // 털 색 (황토 실제 털 색이 정해지면 바꾼다)
const EAR = 0xc98a52;
const DARK = 0x3b2a20;

function drawHwangtoFace(g, size) {
  const c = size / 2;
  g.fillStyle(EAR);
  g.fillEllipse(c - size * 0.33, c - size * 0.02, size * 0.26, size * 0.46); // 왼쪽 귀
  g.fillEllipse(c + size * 0.33, c - size * 0.02, size * 0.26, size * 0.46); // 오른쪽 귀
  g.fillStyle(FUR);
  g.fillCircle(c, c, size * 0.36); // 얼굴
  g.fillStyle(DARK);
  g.fillCircle(c - size * 0.13, c - size * 0.08, size * 0.045); // 눈
  g.fillCircle(c + size * 0.13, c - size * 0.08, size * 0.045);
  g.fillCircle(c, c + size * 0.04, size * 0.05); // 코
}

const GENERATORS = {
  hwangto_idle(g, size = 128) {
    drawHwangtoFace(g, size);
    g.fillStyle(0x8a3a3a);
    g.fillEllipse(size / 2, size * 0.66, size * 0.2, size * 0.16); // 벌린 입
    return [size, size];
  },

  hwangto_catch(g, size = 128) {
    drawHwangtoFace(g, size);
    g.fillStyle(0xffffff);
    g.fillCircle(size / 2, size * 0.66, size * 0.09); // 입에 문 공
    g.lineStyle(2, 0xbbbbbb);
    g.strokeCircle(size / 2, size * 0.66, size * 0.09);
    return [size, size];
  },

  ball_white(g, size = 32) {
    g.fillStyle(0xffffff);
    g.fillCircle(size / 2, size / 2, size / 2 - 2);
    g.lineStyle(2, 0xb8b8b8);
    g.strokeCircle(size / 2, size / 2, size / 2 - 2);
    return [size, size];
  },

  ball_gold(g, size = 32) {
    g.fillStyle(0xffcc33);
    g.fillCircle(size / 2, size / 2, size / 2 - 2);
    g.lineStyle(2, 0xd99a00);
    g.strokeCircle(size / 2, size / 2, size / 2 - 2);
    g.fillStyle(0xfff3b0);
    g.fillCircle(size * 0.38, size * 0.36, size * 0.1); // 반짝임
    return [size, size];
  },

  broccoli(g, size = 32) {
    g.fillStyle(0x7fae5a);
    g.fillRect(size * 0.42, size * 0.5, size * 0.16, size * 0.45); // 줄기
    g.fillStyle(0x3f8f3a);
    g.fillCircle(size * 0.3, size * 0.4, size * 0.2);
    g.fillCircle(size * 0.7, size * 0.4, size * 0.2);
    g.fillCircle(size * 0.5, size * 0.26, size * 0.22);
    return [size, size];
  },

  bg_livingroom(g) {
    g.fillStyle(0xfdf3e7);
    g.fillRect(0, 0, GAME_WIDTH, FLOOR_Y); // 벽
    g.fillStyle(0xf6e2c8);
    g.fillRect(0, FLOOR_Y - 140, GAME_WIDTH, 140); // 벽 아래쪽 띠
    g.fillStyle(0xc99a6b);
    g.fillRect(0, FLOOR_Y, GAME_WIDTH, GAME_HEIGHT - FLOOR_Y); // 마루 바닥
    g.lineStyle(2, 0xb5875a);
    for (let x = 0; x < GAME_WIDTH; x += 60) g.lineBetween(x, FLOOR_Y, x, GAME_HEIGHT);
    return [GAME_WIDTH, GAME_HEIGHT];
  },
};

/** 아직 로드되지 않은 그림을 도형으로 만들어 같은 key로 등록한다. */
export function createMissingTextures(scene) {
  for (const [key, draw] of Object.entries(GENERATORS)) {
    if (scene.textures.exists(key)) continue;
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    const [w, h] = draw(g);
    g.generateTexture(key, w, h);
    g.destroy();
  }
}
