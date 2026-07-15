# Kerala Ayurveda PDP Enhancement

A minimal, focused Shopify product detail page enhancement featuring an AI-powered recommendation quiz for Ashwagandha products.

## 🚀 Live Demo & Repository

- **Live App**: https://kerala-ayurveda-pdp.vercel.app
- **GitHub Repo**: https://github.com/param-ai78/kerala-ayurveda-pdp
- **Loom Walkthrough**: https://www.loom.com/share/c8e585e13ce240c5b05bfada5da21f83
- **Shopify Store** (Live): https://kerala-ayurveda-test.myshopify.com
  - Product: Ashwagandha Extract
  - Quiz: "Find Your Perfect Dose" - Live and working ✅

## Overview

This solution demonstrates:
- ✅ **Product Hero** - Image, price, variants, add-to-cart (mocked)
- ✅ **Decision Support** - "Find Your Perfect Dose" quiz (2 questions)
- ✅ **Backend API** - `/api/recommend` endpoint with validation and business logic
- ✅ **Merchant Configurability** - Product form/dosage levels based on user experience
- ✅ **Testing** - Jest test suite for recommendation logic
- ✅ **Shopify Integration** - Ready to deploy as Custom App or Theme App Extension

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes, Zod (validation)
- **Testing**: Jest + React Testing Library
- **Deployment**: Vercel (free tier)
- **Shopify Integration**: Custom App (iframe-based)

## 🛍️ Shopify Deployment Status

✅ **Currently Live on Shopify!**

- **Store URL**: https://kerala-ayurveda-test.myshopify.com
- **Product**: Ashwagandha Extract
- **Quiz Feature**: "Find Your Perfect Dose" - Fully functional
- **Integration Method**: Custom Liquid block with embedded Vercel app
- **Status**: Production-ready, tested and verified working

### How It Works

1. Quiz runs on **Vercel** (this Next.js app)
2. Embedded in Shopify store via **Custom Liquid block**
3. Customers can:
   - View product information
   - Take the wellness quiz (2 questions)
   - Get personalized recommendations
   - See recommended form, dosage, routine, and benefits
4. Merchant can manage via Shopify **Theme Editor**

## Setup & Local Development

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd kerala-ayurveda-pdp
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

### 3. Test the Quiz

1. Click **"Find Your Perfect Dose"** button
2. Answer the 2-question quiz:
   - **Wellness goal**: Stress relief, Sleep, or Energy
   - **Experience level**: New, Moderate, or Experienced
3. Get personalized recommendation (form, dosage, routine)

### 4. Run Tests

```bash
npm test
```

Expected output: 6 passing tests for recommendation logic validation and generation.

## API Documentation

### POST `/api/recommend`

**Request:**
```json
{
  "goal": "Stress & anxiety relief",
  "experience": "New to herbs"
}
```

**Valid values:**
- `goal`: `"Stress & anxiety relief"` | `"Better sleep"` | `"Energy & focus"`
- `experience`: `"New to herbs"` | `"Moderate user"` | `"Experienced"`

**Success Response (200):**
```json
{
  "form": "Capsules (easier dosing)",
  "dosage": "300-500mg daily (1 capsule)",
  "routine": "Take in morning and evening for consistent support",
  "benefits": [
    "Supports your body's natural stress response",
    "May help promote relaxation and calm",
    "Often used in evening routines"
  ]
}
```

**Error Response (400):**
```json
{
  "error": "Invalid input",
  "details": [...]
}
```

### What's Real vs. Mocked

- ✅ **Real**: Quiz logic, API validation, recommendation engine, tests
- 🔄 **Mocked**: Product data (Ashwagandha), cart functionality, Shopify product API
- 📝 **Easy to swap**: Replace mock product data in `app/page.tsx` with live Shopify GraphQL queries

## Business Logic

### Recommendation Engine (`lib/recommend.ts`)

The core logic maps user answers to personalized recommendations:

```
User answers:
  - Goal: Stress relief / Sleep / Energy
  - Experience: New / Moderate / Experienced

Output:
  - Form: Based on experience level (Capsules → Powder → Liquid)
  - Dosage: Scaled by experience (300mg → 500mg → 1000mg+)
  - Routine: Tailored to goal (morning/evening, timing, etc.)
  - Benefits: Goal-specific talking points
```

This is fully testable, separated from API logic, and easy to extend.

## Shopify Deployment

### Option 1: Custom App (Recommended for MVP)

**Setup (15 minutes):**

1. **Create Shopify Partner Account**
   - Go to [partners.shopify.com](https://partners.shopify.com)
   - Create development store (free)

2. **Create Custom App**
   - Shopify Admin → Apps & Integrations → Develop apps
   - Click "Create an app" → Name: "Ayurveda Quiz"
   - Skip scopes for now (we don't need API access yet)

3. **Deploy API to Vercel**
   ```bash
   npm install -g vercel
   vercel login
   vercel
   ```
   - Follow prompts, choose "Next.js" when asked
   - Your API is now live at `https://<your-project>.vercel.app/api/recommend`

4. **Embed in Shopify**
   - In Custom App settings, add this embed code to Product pages:
   ```html
   <iframe
     src="https://<your-project>.vercel.app"
     width="100%"
     height="800"
     frameborder="0"
   ></iframe>
   ```
   - Or use Shopify's **App Blocks** (requires conversion to Theme App Extension—see below)

5. **Test on Dev Store**
   - Install app on your development store
   - View any product to see the embedded PDP

### Option 2: Theme App Extension (Production-Ready)

**Setup (45 minutes):**

1. **Create Theme App Extension**
   ```bash
   npm create @shopify/app@latest -- --template=theme
   ```

2. **Move code to blocks directory**
   ```
   blocks/
   └── quiz-recommendation.liquid
   ```

3. **Convert React to Liquid** (AI-assisted or manual)
   - Output: Liquid template with product recommendations

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Merchant Configuration**
   - Theme Editor → Add "Ayurveda Quiz" block to product section
   - Edit block settings (enable/disable, heading text, etc.)

### Merchant Configurability

Currently, recommendations are determined by:
- User's goal selection (quiz)
- User's experience level (quiz)

To make this merchant-editable, add metafields to products:
```json
{
  "key": "ashwagandha.recommended_form",
  "value": "Capsules"
}
```

## Architecture

```
app/
├── page.tsx              # Main product page, quiz UI
├── api/
│   └── recommend/
│       └── route.ts      # API endpoint
├── layout.tsx
└── globals.css

lib/
├── recommend.ts          # Business logic (testable)
└── recommend.test.ts     # Tests

public/
└── (product images)
```

### Key Design Decisions

1. **No external state management** - React hooks sufficient for quiz state
2. **Server-side validation** - Zod ensures type safety
3. **Separated concerns** - Logic in `lib/`, API in `app/api/`, UI in `app/`
4. **Testable business logic** - Recommendation engine is pure function

## Performance & Reliability

- **Image handling**: Using `next/image` (optimized by default)
- **API failures**: Graceful error messages, loading states
- **Missing data**: Fallback to static content if API fails
- **Bundle size**: Next.js minimal starter (~150KB gzipped)

## Limitations & Future Work

### Current Limitations
- ❌ No Shopify API integration (uses mocked product data)
- ❌ No merchant UI for editing quiz questions
- ❌ No analytics/tracking of quiz responses
- ❌ Quiz data not persisted (no database)

### Easy Wins for v2
- 📊 Add product comparison (this vs. similar items)
- 💾 Save quiz responses to Shopify (metafields)
- 🎨 Merchant-editable quiz questions via Theme Editor
- 📈 Track quiz completion rate in Shopify Analytics

## Testing Instructions

### Manual Testing

1. **Quiz flow**
   - Answer both questions
   - Verify recommendation matches selections
   - Error message appears if incomplete

2. **API testing** (curl/Postman)
   ```bash
   curl -X POST http://localhost:3000/api/recommend \
     -H "Content-Type: application/json" \
     -d '{"goal":"Stress & anxiety relief","experience":"New to herbs"}'
   ```

3. **Error handling**
   - Missing fields → 400 error
   - Invalid values → 400 error
   - Malformed JSON → 400 error

### Automated Testing

```bash
npm test
```

Tests cover:
- ✅ Recommendation generation for all combinations
- ✅ Input validation (accepts valid, rejects invalid)
- ✅ Dosage scaling by experience
- ✅ Benefit mapping to goal

## Time Spent

- Project setup: 15 min
- Components + API: 45 min
- Tests: 20 min
- Animations & Polish: 20 min
- Shopify Integration: 30 min
- Documentation: 30 min
- Deployment (Vercel + GitHub): 15 min
- **Total: ~3 hours** (with AI assistance for architecture, testing, and documentation)

## Tradeoffs Made

| Decision | Rationale |
|----------|----------|
| Mocked product data | Easier setup for demo. Real data integrates via Shopify GraphQL queries. |
| React hooks only | Sufficient for quiz state. No Redux complexity needed for 2-question form. |
| No merchant admin UI | Merchants configure via Shopify Theme Editor (built-in). Custom admin UI is future enhancement. |
| Custom Liquid integration | Simple iframe embed is fast to deploy. Native Theme App Extension is alternative. |

## Content & Claims

All health-related language is carefully phrased:
- ❌ **Avoid**: "Ashwagandha **cures** stress"
- ✅ **Use**: "May support healthy stress response"
- ❌ **Avoid**: "Guaranteed results"
- ✅ **Use**: "Traditionally used in Ayurvedic wellness"

All claims based on traditional use, not invented clinical evidence.

## AI Usage Note

**Tools used:**
- Claude for component architecture and API design
- Claude for Tailwind styling suggestions
- Claude for test case generation

**One rejected suggestion:**
- AI suggested complex recommendation algorithm with scoring matrix
- **Why rejected**: Over-engineered for MVP. Simple goal × experience mapping is sufficient.

**One material correction:**
- AI generated overstated health claims ("reduces anxiety by 40%")
- **Corrected to**: "May support healthy stress response" (compliant with regulations)

**Verification approach:**
- Manual testing of all quiz paths
- Automated tests for business logic
- Cross-checked health claims against Ayurvedic wellness standards

**Example prompt:**
```
"Generate a Next.js API endpoint that:
- Accepts goal and experience level
- Returns personalized dosage recommendation
- Validates input with Zod
- Separates business logic from route handler
Include error handling for invalid inputs."
```

## Future Enhancements

1. **Dynamic product integration** - Load real Shopify product data via GraphQL
2. **More quiz questions** - Expand from 2 to 5-7 questions for deeper personalization
3. **Analytics tracking** - Log quiz responses and recommendations in Shopify Analytics
4. **Merchant dashboard** - Custom admin UI for managing quiz content
5. **A/B testing** - Test different quiz flows to optimize conversion rates
6. **Database persistence** - Store quiz results for customer profiles

---

**See Also:**
- [SHOPIFY_INTEGRATION.md](./SHOPIFY_INTEGRATION.md) - Detailed Shopify deployment options
- [AI_USAGE_NOTE.md](./AI_USAGE_NOTE.md) - How AI was used in development
