import { generateRecommendation, validateQuizInput } from './recommend'

describe('generateRecommendation', () => {
  it('should recommend capsules for new users with stress relief goal', () => {
    const result = generateRecommendation({
      goal: 'Stress & anxiety relief',
      experience: 'New to herbs',
    })

    expect(result.form).toContain('Capsules')
    expect(result.dosage).toContain('300-500mg')
    expect(result.routine).toContain('morning and evening')
  })

  it('should recommend powder or capsules for moderate users', () => {
    const result = generateRecommendation({
      goal: 'Better sleep',
      experience: 'Moderate user',
    })

    expect(result.form).toContain('Powder or Capsules')
    expect(result.dosage).toContain('500-1000mg')
  })

  it('should recommend liquid extract for experienced users', () => {
    const result = generateRecommendation({
      goal: 'Energy & focus',
      experience: 'Experienced',
    })

    expect(result.form).toContain('Liquid Extract')
    expect(result.dosage).toContain('1000-2000mg')
  })

  it('should include benefits matching the selected goal', () => {
    const result = generateRecommendation({
      goal: 'Better sleep',
      experience: 'New to herbs',
    })

    expect(result.benefits.some(b => b.toLowerCase().includes('sleep'))).toBe(true)
    expect(result.benefits.length).toBeGreaterThan(0)
  })

  it('should validate correct quiz input', () => {
    const input = {
      goal: 'Stress & anxiety relief',
      experience: 'New to herbs',
    }
    expect(() => validateQuizInput(input)).not.toThrow()
  })

  it('should reject invalid quiz input', () => {
    const input = {
      goal: 'Invalid goal',
      experience: 'Invalid experience',
    }
    expect(() => validateQuizInput(input)).toThrow()
  })
})
