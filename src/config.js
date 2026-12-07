// 게임 밸런스 숫자는 전부 여기서만 고친다. (기획서 '규칙과 점수', '난이도 곡선' 표와 1:1 대응)

export const GAME_WIDTH = 360;
export const GAME_HEIGHT = 640;

/** 한 판 길이 (초) */
export const ROUND_SECONDS = 60;

/** 남은 시간이 이 값 이하이면 타이머를 빨갛게 */
export const TIMER_WARNING_SECONDS = 10;

/** 바닥 윗면 y 좌표. 공이 여기 닿으면 '놓침' */
export const FLOOR_Y = 590;

export const HWANGTO = {
  y: 545, // 황토 중심 y
  size: 96, // 화면에 그릴 크기 (원본 그림이 128px이어도 이 크기로 줄여 그림)
  catchHalfWidth: 38, // 입 중심에서 좌우로 이 거리 안이면 받은 것
  keyboardSpeed: 420, // ← → 키 이동 속도 (px/초)
  followLerp: 0.35, // 손가락 따라가는 부드러움 (1이면 즉시)
  stunMs: 500, // 브로콜리 먹으면 멈칫하는 시간
};

/**
 * 공 종류. weight는 등장 비율(합이 100일 필요는 없음).
 * 줄일 때는 weight를 0으로 두면 등장하지 않는다.
 */
export const BALL_TYPES = [
  { key: 'ball_white', points: 1, weight: 85, size: 26 },
  { key: 'ball_gold', points: 3, weight: 10, size: 26 },
  { key: 'broccoli', points: -2, weight: 5, size: 32, stun: true },
];

/**
 * 난이도 구간. fromSec 이상이면 해당 구간 적용.
 * fallSeconds: 화면 위에서 바닥까지 걸리는 시간 (작을수록 빠름)
 * spawnEvery: 공 생성 간격 (초)
 * maxPerSpawn: 한 번에 떨어지는 공 최대 개수 (1~이 값 사이 랜덤)
 */
export const STAGES = [
  { fromSec: 0, label: '몸풀기', fallSeconds: 3.0, spawnEvery: 1.0, maxPerSpawn: 1 },
  { fromSec: 20, label: '보통', fallSeconds: 2.2, spawnEvery: 0.7, maxPerSpawn: 2 },
  { fromSec: 40, label: '막판 러시', fallSeconds: 1.6, spawnEvery: 0.5, maxPerSpawn: 2 },
];

/** 결과 화면 '황토 쇼츠 보러 가기' 링크. 비워 두면 버튼이 '준비 중'으로 보인다. */
export const SHORTS_URL = '';

export const COLORS = {
  bg: 0xfdf3e7,
  text: '#4a3b2f',
  accent: '#e8833a',
  warning: '#e5484d',
  button: 0xe8833a,
  buttonText: '#ffffff',
};

export const FONT = '"Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
