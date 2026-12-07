// 반응 측정용 이벤트 기록 자리.
// 3주차에 GoatCounter 또는 GA4를 붙일 때 이 파일의 send()만 바꾸면 된다.
// 기획서 '소개 페이지 반응 지표' 표의 이벤트 이름과 맞춘다.

export const EVENTS = {
  START: 'game_start', // '시작' 클릭 → 게임 시작률
  FINISH: 'game_finish', // 60초 완주 → 완주율, 평균 점수
  RETRY: 'game_retry', // '다시 하기' → 재도전율
  SHORTS_CLICK: 'shorts_click', // '황토 쇼츠 보러 가기' → 쇼츠 복귀율
};

export function track(eventName, data = {}) {
  send(eventName, data);
}

function send(eventName, data) {
  // TODO(3주차): 분석 도구 연동. 지금은 개발자 도구 콘솔에서 확인만 한다.
  if (import.meta.env.DEV) console.info('[track]', eventName, data);
}
