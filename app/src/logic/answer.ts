import type { Question } from '../types';

const NUMS = '①②③④';

/** 인정되는 정답 번호 전체. 교재가 출제 오류로 복수 정답을 인정한 문항은 altAnswers 가 붙는다. */
export function acceptedAnswers(q: Pick<Question, 'answer' | 'altAnswers'>): number[] {
  const alt = (q.altAnswers ?? []).filter((n) => [1, 2, 3, 4].includes(n) && n !== q.answer);
  return [q.answer, ...alt].sort((a, b) => a - b);
}

/** 고른 번호가 정답인가 (복수 정답 중 하나면 정답) */
export function isCorrectChoice(q: Pick<Question, 'answer' | 'altAnswers'>, selected: number | null | undefined): boolean {
  return selected != null && acceptedAnswers(q).includes(selected);
}

/** 화면 표시용 정답 글자. 예: "③" 또는 "③, ④" */
export function answerLabel(q: Pick<Question, 'answer' | 'altAnswers'>): string {
  return acceptedAnswers(q).map((n) => NUMS[n - 1]).join(', ');
}
