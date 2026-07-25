import type { ProgramCategoryOption } from '../types';

export const PROGRAM_CATEGORIES: ProgramCategoryOption[] = [
  { value: 'after_school_tutoring', label: 'After-School Tutoring / Academic Support' },
  { value: 'food_security', label: 'Food Security (Pantry, Meals)' },
  { value: 'workforce_development', label: 'Workforce Development / Job Training' },
  { value: 'early_childhood_education', label: 'Early Childhood Education' },
  { value: 'housing_homelessness', label: 'Housing & Homelessness Services' },
  { value: 'health_behavioral_health', label: 'Health / Behavioral Health' },
  { value: 'youth_mentoring', label: 'Youth Mentoring' },
  { value: 'adult_literacy_esl', label: 'Adult Literacy / ESL' },
  { value: 'senior_services', label: 'Senior Services' },
  { value: 'other_uncategorized', label: 'Other / Not Listed' },
];

export function categoryLabel(value: string): string {
  return PROGRAM_CATEGORIES.find((c) => c.value === value)?.label ?? value;
}
