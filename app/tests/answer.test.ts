import { describe, expect, it } from 'vitest';
import { acceptedAnswers, answerLabel, isCorrectChoice } from '../src/logic/answer';
import { revisedAttempt } from '../src/logic/learning';
import type { Attempt } from '../src/types';
import { sessionTitle, sessionShort } from '../src/logic/session';

describe('복수 정답', () => {
  const single = { answer: 3 as const };
  const multi = { answer: 3 as const, altAnswers: [4] };
  it('정답 하나인 문항은 그 번호만 정답', () => {
    expect(isCorrectChoice(single, 3)).toBe(true);
    expect(isCorrectChoice(single, 4)).toBe(false);
    expect(isCorrectChoice(single, null)).toBe(false);
    expect(answerLabel(single)).toBe('③');
  });
  it('교재가 인정한 복수 정답은 어느 것을 골라도 정답', () => {
    expect(isCorrectChoice(multi, 3)).toBe(true);
    expect(isCorrectChoice(multi, 4)).toBe(true);
    expect(isCorrectChoice(multi, 1)).toBe(false);
    expect(acceptedAnswers({ answer: 4, altAnswers: [1] })).toEqual([1, 4]);
    expect(answerLabel(multi)).toBe('③, ④');
  });
  it('잘못된 번호는 무시', () => {
    expect(acceptedAnswers({ answer: 2, altAnswers: [2, 9] })).toEqual([2]);
  });
  it('답 고치기도 복수 정답을 인정', () => {
    const a: Attempt = {
      id: 'a', questionId: 'q', sessionId: 's', at: '2026-12-31T00:00:00.000Z', selected: 1, correct: false,
      timeMs: 1, mode: 'practice', isReview: false, reviewStage: 0, nextDue: '2027-01-01', dataVersion: 1,
    } as Attempt;
    expect(revisedAttempt(a, [3, 4], 4, [a]).correct).toBe(true);
    expect(revisedAttempt(a, 3, 4, [a]).correct).toBe(false);
  });
});

describe('sessionTitle', () => {
  it('일반 회차와 실전모의고사를 구분한다', () => {
    expect(sessionTitle(2025, 4)).toBe('2025년 4회');
    expect(sessionTitle(2026, 91)).toBe('실전모의고사 1회');
    expect(sessionShort(2026, 93)).toBe('모의3회');
  });
});
