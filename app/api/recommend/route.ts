import { NextRequest, NextResponse } from 'next/server'
import { validateQuizInput, generateRecommendation } from '@/lib/recommend'
import { ZodError } from 'zod'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const input = validateQuizInput(body)

    // Generate recommendation based on validated input
    const recommendation = generateRecommendation(input)

    // Return success response
    return NextResponse.json(recommendation, { status: 200 })
  } catch (error) {
    // Handle validation errors
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: 'Invalid input',
          details: error.errors,
        },
        { status: 400 }
      )
    }

    // Handle other errors
    console.error('Recommendation API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate recommendation' },
      { status: 500 }
    )
  }
}
