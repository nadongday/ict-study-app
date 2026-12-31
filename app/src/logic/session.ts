/** 실전모의고사는 round 91~99로 저장한다(교재에 연도가 없음). 화면에는 "실전모의고사 N회"로 보인다. */
export const MOCK_ROUND_BASE = 90;
export function isMockRound(round: number): boolean {
  return round > MOCK_ROUND_BASE;
}
export function sessionTitle(year: number, round: number): string {
  return isMockRound(round) ? `실전모의고사 ${round - MOCK_ROUND_BASE}회` : `${year}년 ${round}회`;
}
export function sessionShort(year: number, round: number): string {
  return isMockRound(round) ? `모의${round - MOCK_ROUND_BASE}회` : `${year}-${round}회`;
}
