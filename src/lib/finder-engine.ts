import type { University } from '@/types/university';
import type { QuizAnswers } from '@/types/finder';

const REGION_MAP: Record<string, string> = {
  uk: 'Europe',
  lithuania: 'Europe',
  hungary: 'Europe',
  italy: 'Europe',
  malta: 'Europe',
  cyprus: 'Europe',
  usa: 'North America',
  canada: 'North America',
  australia: 'Oceania',
  'new-zealand': 'Oceania',
  malaysia: 'Asia-Pacific',
  china: 'Asia',
};

export function scoreUniversity(university: University, answers: QuizAnswers): number {
  let score = 0;

  // Level match: +30
  if (answers.level && university.programs.some(p => p.level === answers.level)) {
    score += 30;
  }

  // Field match: +25
  if (answers.field && university.programs.some(p => p.fields.includes(answers.field))) {
    score += 25;
  }

  // IELTS: student meets or no IELTS entered: +20
  if (!answers.ielts || answers.ielts >= university.minIELTS) {
    score += 20;
  }

  // CGPA minimum 2.5: +10
  if (!answers.cgpa || answers.cgpa >= 2.5) {
    score += 10;
  }

  // Budget: tuition within range: +10
  if (!answers.budgetMax || university.tuitionMin <= answers.budgetMax) {
    score += 10;
  }

  // Region match: +15
  if (answers.regions && answers.regions.length > 0) {
    const uniRegion = REGION_MAP[university.countrySlug];
    if (uniRegion && answers.regions.includes(uniRegion)) {
      score += 15;
    }
  }

  // Scholarship preference: +5 bonus if partner and scholarship available
  if (answers.needsScholarship !== 'no' && university.scholarships.length > 0) {
    score += 5;
  }

  return score;
}

export function getRecommendations(
  answers: QuizAnswers,
  universities: University[]
): Array<{ university: University; score: number; matchReasons: string[] }> {
  return universities
    .map(u => {
      const score = scoreUniversity(u, answers);
      const matchReasons: string[] = [];

      if (answers.level && u.programs.some(p => p.level === answers.level)) {
        matchReasons.push(`Offers ${answers.level} programs`);
      }
      if (answers.field && u.programs.some(p => p.fields.includes(answers.field))) {
        matchReasons.push(`Strong in ${answers.field}`);
      }
      if (!answers.ielts || answers.ielts >= u.minIELTS) {
        matchReasons.push('Meets your IELTS score');
      }
      if (!answers.budgetMax || u.tuitionMin <= answers.budgetMax) {
        matchReasons.push('Within your budget');
      }
      if (u.scholarships.length > 0) {
        matchReasons.push('Scholarships available');
      }

      return { university: u, score, matchReasons };
    })
    .filter(({ score }) => score >= 40)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}
