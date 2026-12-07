import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT, COLORS } from './config.js';
import { BootScene } from './scenes/BootScene.js';
import { StartScene } from './scenes/StartScene.js';
import { GameScene } from './scenes/GameScene.js';
import { ResultScene } from './scenes/ResultScene.js';

// 화면 흐름: Boot(그림 준비) → Start → Game(60초) → Result → (다시 하기) Game
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: COLORS.bg,
  scale: {
    mode: Phaser.Scale.FIT, // 360×640 비율을 유지한 채 화면에 맞춤
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
  },
  scene: [BootScene, StartScene, GameScene, ResultScene],
});

// 개발 중 브라우저 콘솔에서 상태를 들여다보기 위한 연결 (배포본에는 포함되지 않음)
if (import.meta.env.DEV) window.__game = game;
