// 시험 설정 — scripts/new_exam_app.py 가 spec 파일로부터 생성한다.
// 과목·시간·과락·합격 기준을 바꾸려면 이 파일의 EXAM 값만 고친다.

export interface SubjectScheme {
  id: string;
  label: string;
  years: [number, number]; // 적용 연도 범위 (포함)
  subjects: { no: number; name: string; questions: number }[];
  timeLimitMin: number;
  /** 과목당 과락 기준 (점수 미만이면 과락) */
  subjectFailBelow: number;
  /** 평균 합격 기준 (이상이면 합격) */
  passAverage: number;
  /** 공식 기준 확인 여부 */
  officialChecked: boolean;
}

export interface ExamConfig {
  /** 문제 ID 앞부분. 예: ict → ict-2024-1-001 */
  id: string;
  /** 시험 이름. 예: 정보통신기사 필기 */
  name: string;
  /** IndexedDB 이름 앞부분. 같은 github.io 주소에 앱을 여러 개 올려도 데이터가 섞이지 않게 시험마다 다르게 둔다 */
  dbPrefix: string;
  schemes: SubjectScheme[];
}

// @generated-config-start
// 주의: officialChecked=false 인 기준은 공식 출제기준으로 확인 전의 값이다.
export const EXAM: ExamConfig = {
  id: 'ict',
  name: '정보통신기사 필기',
  dbPrefix: 'ict',
  schemes: [
    {
      id: 'ict-2022',
      label: '2022년~ (5과목 100문항)',
      years: [2022, 2099],
      subjects: [
        { no: 1, name: '정보전송일반', questions: 20 },
        { no: 2, name: '정보통신기기', questions: 20 },
        { no: 3, name: '정보통신네트워크', questions: 20 },
        { no: 4, name: '정보시스템운용', questions: 20 },
        { no: 5, name: '컴퓨터일반 및 정보설비기준', questions: 20 },
      ],
      timeLimitMin: 150,
      subjectFailBelow: 40,
      passAverage: 60,
      officialChecked: true,
    },
  ],
};
// @generated-config-end

export function schemeForYear(year: number, exam: ExamConfig = EXAM): SubjectScheme {
  return exam.schemes.find((s) => year >= s.years[0] && year <= s.years[1]) ?? exam.schemes[0];
}

export function schemeById(id: string, exam: ExamConfig = EXAM): SubjectScheme | undefined {
  return exam.schemes.find((s) => s.id === id);
}
