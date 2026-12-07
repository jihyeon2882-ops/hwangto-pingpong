// 여러 화면에서 같이 쓰는 글자·버튼 모양
import Phaser from 'phaser';
import { COLORS, FONT } from './config.js';

export function addText(scene, x, y, text, size = 20, color = COLORS.text) {
  return scene.add
    .text(x, y, text, { fontFamily: FONT, fontSize: `${size}px`, color, fontStyle: 'bold', align: 'center' })
    .setOrigin(0.5)
    // 고해상도 폰에서 글자가 흐리지 않게 2배로 그린다.
    // Canvas 렌더러(WebGL이 없는 기기)에서는 이 설정이 글자 위치를 틀어지게 해서 WebGL일 때만 쓴다.
    .setResolution(scene.sys.game.renderer.type === Phaser.WEBGL ? 2 : 1);
}

/** 둥근 버튼. disabled이면 회색이고 눌리지 않는다. */
export function addButton(scene, x, y, label, onClick, { width = 200, height = 54, disabled = false } = {}) {
  const bg = scene.add.graphics();
  bg.fillStyle(disabled ? 0xcfc6bd : COLORS.button);
  bg.fillRoundedRect(-width / 2, -height / 2, width, height, height / 2);

  const text = addText(scene, 0, 0, label, 20, COLORS.buttonText);
  const button = scene.add.container(x, y, [bg, text]).setSize(width, height);

  if (!disabled) {
    button.setInteractive({ useHandCursor: true });
    button.on('pointerdown', () => button.setScale(0.95));
    button.on('pointerout', () => button.setScale(1));
    button.on('pointerup', () => {
      button.setScale(1);
      onClick();
    });
  }
  return button;
}
