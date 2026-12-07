// 최고 점수를 브라우저 localStorage에 저장한다. (서버·로그인 없음)
// 사생활 보호 모드 등에서 localStorage가 막혀도 게임은 계속 돌아가야 하므로 예외를 삼킨다.

const BEST_KEY = 'hwangto-pingpong:best';

export function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

/** 새 점수가 최고 기록이면 저장하고 true를 돌려준다. */
export function saveBestIfHigher(score) {
  if (score <= loadBest()) return false;
  try {
    localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // 저장 실패는 무시 (게임 진행에는 영향 없음)
  }
  return true;
}
