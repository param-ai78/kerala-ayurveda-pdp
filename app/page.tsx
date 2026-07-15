'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface QuizAnswer {
  goal: string | null
  experience: string | null
}

interface Recommendation {
  form: string
  dosage: string
  routine: string
  benefits: string[]
}

const PRODUCT = {
  name: 'Ashwagandha Withanolides Extract',
  price: 29.99,
  rating: 4.8,
  reviews: 324,
  image: 'https://images.pexels.com/photos/3683076/pexels-photo-3683076.jpeg?auto=compress&cs=tinysrgb&w=600',
  description:
    'Premium Ashwagandha extract with standardized Withanolides. Used in Ayurvedic wellness traditions for centuries.',
  benefits: [
    'May support healthy stress response',
    'Traditionally used for relaxation',
    'Non-GMO and organically sourced',
    'Third-party tested for purity',
  ],
}

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false)
  const [answers, setAnswers] = useState<QuizAnswer>({ goal: null, experience: null })
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleQuizStart = () => {
    setShowQuiz(true)
    setError(null)
  }

  const handleAnswerChange = (key: keyof QuizAnswer, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmitQuiz = async () => {
    if (!answers.goal || !answers.experience) {
      setError('Please answer both questions')
      return
    }

    setLoading(true)
    setError(null)
    setRecommendation(null)

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(answers),
      })

      if (!response.ok) throw new Error('Failed to get recommendation')

      const data = await response.json()
      setRecommendation(data)
    } catch (err) {
      setError('Could not fetch recommendation. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    alert(`Added ${PRODUCT.name} to cart (Demo)`)
  }

  const LoadingSpinner = () => (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
    />
  )

  return (
    <main className="min-h-screen bg-gradient-to-b from-ayurveda-cream to-white">
      <div className="container py-8">
        {/* Product Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-8 mb-12"
        >
          <div className="flex items-center justify-center bg-ayurveda-cream rounded-lg p-8">
            <img
              src={PRODUCT.image}
              alt={PRODUCT.name}
              className="rounded-lg shadow-lg w-full max-w-sm h-auto max-h-96"
              loading="eager"
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                const parent = e.currentTarget.parentElement
                if (parent) {
                  const fallback = document.createElement('div')
                  fallback.className = 'w-full max-w-sm h-96 rounded-lg bg-gradient-to-br from-ayurveda-green to-green-600 flex items-center justify-center text-white text-center p-4'
                  fallback.innerHTML = `
                    <div>
                      <div class="text-6xl mb-4">🌿</div>
                      <h3 class="text-xl font-bold mb-2">Ashwagandha Extract</h3>
                      <p class="text-sm opacity-90">Premium Ayurvedic Wellness Product</p>
                    </div>
                  `
                  parent.appendChild(fallback)
                }
              }}
            />
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-ayurveda-green mb-2">
              {PRODUCT.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-ayurveda-gold">${PRODUCT.price}</span>
              <div className="text-sm">
                <span className="text-yellow-500">★★★★★</span> {PRODUCT.rating}/5 ({PRODUCT.reviews} reviews)
              </div>
            </div>

            <p className="text-gray-700 mb-6 text-lg">{PRODUCT.description}</p>

            {/* Benefits */}
            <div className="bg-white rounded-lg p-4 mb-6 border-l-4 border-ayurveda-green">
              <h3 className="font-bold text-ayurveda-green mb-3">Key Benefits</h3>
              <ul className="space-y-2">
                {PRODUCT.benefits.map((benefit, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-ayurveda-green">✓</span> {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Variant selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Select Form</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>Capsules (60 ct) - $29.99</option>
                <option>Powder (100g) - $24.99</option>
                <option>Liquid Extract - $34.99</option>
              </select>
            </div>

            {/* CTA */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full bg-ayurveda-green text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
              >
                Add to Cart
              </button>
              {!showQuiz && (
                <button
                  onClick={handleQuizStart}
                  className="w-full bg-ayurveda-gold text-ayurveda-green py-3 rounded-lg font-semibold hover:bg-opacity-90 transition"
                >
                  Find Your Perfect Dose →
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quiz Section */}
        <AnimatePresence>
          {showQuiz && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8 border-t-4 border-ayurveda-green"
            >
            <h2 className="text-2xl font-bold text-ayurveda-green mb-6">Find Your Perfect Dose</h2>

            {/* Question 1 */}
            <div className="mb-8">
              <label className="block font-semibold text-gray-900 mb-3">
                What's your main wellness goal?
              </label>
              <div className="space-y-2">
                {['Stress & anxiety relief', 'Better sleep', 'Energy & focus'].map((goal) => (
                  <label key={goal} className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-ayurveda-cream transition">
                    <input
                      type="radio"
                      name="goal"
                      value={goal}
                      checked={answers.goal === goal}
                      onChange={(e) => handleAnswerChange('goal', e.target.value)}
                      className="w-4 h-4"
                    />
                    <span>{goal}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 2 */}
            <div className="mb-8">
              <label className="block font-semibold text-gray-900 mb-3">
                Experience with Ayurvedic herbs?
              </label>
              <div className="space-y-2">
                {['New to herbs', 'Moderate user', 'Experienced'].map((exp) => (
                  <label key={exp} className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-ayurveda-cream transition">
                    <input
                      type="radio"
                      name="experience"
                      value={exp}
                      checked={answers.experience === exp}
                      onChange={(e) => handleAnswerChange('experience', e.target.value)}
                      className="w-4 h-4"
                    />
                    <span>{exp}</span>
                  </label>
                ))}
              </div>
            </div>

            {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

            <button
              onClick={handleSubmitQuiz}
              disabled={loading}
              className="w-full bg-ayurveda-green text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <LoadingSpinner />
                  Getting your recommendation...
                </>
              ) : (
                'Get My Recommendation'
              )}
            </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recommendation Result */}
        <AnimatePresence>
          {recommendation && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl mx-auto bg-gradient-to-r from-ayurveda-green to-green-700 text-white rounded-lg shadow-lg p-8 mt-8"
            >
            <h2 className="text-2xl font-bold mb-6">Your Personalized Recommendation</h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold opacity-90">Recommended Form</p>
                <p className="text-xl font-bold">{recommendation.form}</p>
              </div>

              <div>
                <p className="text-sm font-semibold opacity-90">Suggested Dosage</p>
                <p className="text-xl font-bold">{recommendation.dosage}</p>
              </div>

              <div>
                <p className="text-sm font-semibold opacity-90">Routine Suggestion</p>
                <p className="text-lg">{recommendation.routine}</p>
              </div>

              <div>
                <p className="text-sm font-semibold opacity-90 mb-2">Why this works for you</p>
                <ul className="space-y-1">
                  {recommendation.benefits.map((benefit, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span>✓</span> {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => {
                setShowQuiz(false)
                setRecommendation(null)
                setAnswers({ goal: null, experience: null })
              }}
              className="mt-6 w-full bg-white text-ayurveda-green py-2 rounded-lg font-semibold hover:bg-opacity-90 transition"
            >
              ← Back to Product
            </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
