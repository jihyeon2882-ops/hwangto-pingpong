// 게임이 찾는 그림·소리 파일 목록. 파일은 public/assets/ 에 같은 이름으로 넣는다.
// 파일이 없으면 그림은 도형으로 대신하고(placeholders.js), 소리는 그냥 안 난다.

export const IMAGE_FILES = {
  hwangto_idle: 'assets/hwangto_idle.png',
  hwangto_catch: 'assets/hwangto_catch.png',
  ball_white: 'assets/ball_white.png',
  ball_gold: 'assets/ball_gold.png',
  broccoli: 'assets/broccoli.png',
  bg_livingroom: 'assets/bg_livingroom.png',
  title_logo: 'assets/title_logo.png',
};

export const AUDIO_FILES = {
  bgm_game: 'assets/bgm_game.mp3',
  sfx_catch: 'assets/sfx_catch.mp3',
};

/**
 * 실제로 넣은 파일 이름만 여기 적는다. (없는 파일을 요청하면 콘솔에 404가 찍히므로)
 * 예: 3주차에 황토 그림을 넣었다면 ['hwangto_idle', 'hwangto_catch']
 */
export const AVAILABLE = [];
