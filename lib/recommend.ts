import { z } from 'zod'

const QuizInputSchema = z.object({
  goal: z.enum(['Stress & anxiety relief', 'Better sleep', 'Energy & focus']),
  experience: z.enum(['New to herbs', 'Moderate user', 'Experienced']),
})

export type QuizInput = z.infer<typeof QuizInputSchema>

export interface Recommendation {
  form: string
  dosage: string
  routine: string
  benefits: string[]
}

export function validateQuizInput(data: unknown): QuizInput {
  return QuizInputSchema.parse(data)
}

export function generateRecommendation(input: QuizInput): Recommendation {
  const formMap: Record<QuizInput['experience'], string> = {
    'New to herbs': 'Capsules (easier dosing)',
    'Moderate user': 'Powder or Capsules',
    'Experienced': 'Liquid Extract (more potent)',
  }

  const dosageMap: Record<QuizInput['experience'], string> = {
    'New to herbs': '300-500mg daily (1 capsule)',
    'Moderate user': '500-1000mg daily (1-2 capsules)',
    'Experienced': '1000-2000mg daily (full dose)',
  }

  const routineMap: Record<QuizInput['goal'], string> = {
    'Stress & anxiety relief': 'Take in morning and evening for consistent support',
    'Better sleep': 'Take 30-60 minutes before bedtime with warm milk or water',
    'Energy & focus': 'Take in morning with food for optimal absorption',
  }

  const benefitsMap: Record<QuizInput['goal'], string[]> = {
    'Stress & anxiety relief': [
      'Supports your body\'s natural stress response',
      'May help promote relaxation and calm',
      'Often used in evening routines',
    ],
    'Better sleep': [
      'Traditionally used to support restful sleep',
      'May help with relaxation before bed',
      'Pairs well with evening routines',
    ],
    'Energy & focus': [
      'May help support mental clarity and focus',
      'Provides sustained energy without stimulants',
      'Often taken in the morning',
    ],
  }

  return {
    form: formMap[input.experience],
    dosage: dosageMap[input.experience],
    routine: routineMap[input.goal],
    benefits: benefitsMap[input.goal],
  }
}
