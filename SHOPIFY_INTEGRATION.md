# Shopify Integration Guide

## Overview

This guide shows how to integrate the Kerala Ayurveda PDP into your Shopify store as a Custom App. The app provides a polished product detail page experience with an AI-powered recommendation quiz.

---

## Option 1: Custom App (Simplest - Recommended)

### Setup (15 minutes)

#### 1. Deploy to Vercel (if not done yet)

```bash
npm install -g vercel
vercel login
cd c:\Users\Dell\kerala-ayurveda-pdp
vercel
```

Get your live URL: `https://kerala-ayurveda-pdp.vercel.app`

#### 2. Create Shopify Custom App

1. Go to **Shopify Partner Dashboard** → https://partners.shopify.com
2. Select your **development store**
3. Go to **Admin** → **Apps and integrations** → **Develop apps**
4. Click **Create an app**
5. Name: `Ayurveda Quiz PDP`
6. Click **Create app**

#### 3. Get App Credentials

1. In your app, click **Configuration**
2. Under **Admin API access scopes**, select:
   - `read:products`
   - `read:product_listings`
3. Click **Save**
4. Copy **API Key** and **API Secret** (you'll need these)

#### 4. Embed in Product Pages

**Option A: Using Liquid (Theme Editor)**

1. In Shopify Admin, go to **Sales channels** → **Online store** → **Themes**
2. Click **Customize** on your theme
3. Click **Add section** or **Add app block**
4. Paste this code into a Liquid file or embed block:

```liquid
<div id="quiz-container"></div>

<script>
  // Load your Vercel app in an iframe
  const iframeHtml = `
    <iframe
      src="https://kerala-ayurveda-pdp.vercel.app"
      style="width: 100%; height: 800px; border: none; border-radius: 8px;"
      title="Ayurveda Quiz"
    ></iframe>
  `;
  document.getElementById('quiz-container').innerHTML = iframeHtml;
</script>
```

**Option B: Using Theme App Extension (Production)**

See [Option 2 below](#option-2-theme-app-extension-production)

#### 5. Test on Dev Store

1. Go to your development store
2. View any product
3. You should see the embedded quiz below the product details
4. Click "Find Your Perfect Dose" to test

---

## Option 2: Theme App Extension (Production)

### Setup (45 minutes)

#### 1. Initialize Theme App

```bash
cd c:\Users\Dell\kerala-ayurveda-pdp
npx @shopify/app create -- --template theme
```

#### 2. Create App Block

Create `blocks/quiz-recommendation.liquid`:

```liquid
{% schema %}
{
  "name": "Ayurveda Quiz Recommendation",
  "target": "section",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Find Your Perfect Dose"
    },
    {
      "type": "url",
      "id": "api_url",
      "label": "API URL",
      "default": "https://kerala-ayurveda-pdp.vercel.app/api/recommend"
    }
  ]
}
{% endschema %}

<div id="quiz-container">
  <h2>{{ section.settings.heading }}</h2>
  <div id="quiz-app"></div>
</div>

<script>
  // Load React app
  const script = document.createElement('script');
  script.src = 'https://kerala-ayurveda-pdp.vercel.app/quiz.js';
  document.head.appendChild(script);
</script>
```

#### 3. Deploy

```bash
npm run deploy
```

#### 4. Install on Dev Store

1. Go to **Shopify Partner Dashboard**
2. Click **Create app** → **Create app**
3. Name: `Ayurveda Quiz`
4. Select **Theme app extension**
5. Follow deployment steps
6. Install on development store

---

## Merchant Configuration

Store owners can customize the quiz using Theme Editor:

1. **Go to**: Shopify Admin → **Sales channels** → **Online store** → **Themes**
2. **Click**: **Customize**
3. **Find section**: "Ayurveda Quiz" (or your custom app section)
4. **Edit settings**:
   - **Heading**: Change "Find Your Perfect Dose" to anything
   - **Enable/disable**: Toggle quiz on/off
   - **API endpoint**: Update if hosting on different server
   - **Colors**: Customize button colors to match brand

---

## Customization Guide

### 1. Change Product

Edit `app/page.tsx` line 17-31:

```javascript
const PRODUCT = {
  name: 'Your Product Name',
  price: 29.99,
  image: 'https://your-image-url.jpg',
  description: 'Your product description',
  // ... other fields
}
```

### 2. Add Quiz Questions

Edit `app/page.tsx` lines 171-196:

```javascript
{['Option 1', 'Option 2', 'Option 3'].map((option) => (
  <label key={option}>
    <input type="radio" value={option} />
    <span>{option}</span>
  </label>
))}
```

### 3. Customize Recommendations

Edit `lib/recommend.ts` lines 40-56:

```javascript
const benefitsMap: Record<QuizInput['goal'], string[]> = {
  'Your Goal': [
    'Benefit 1',
    'Benefit 2',
    'Benefit 3',
  ],
  // ... other goals
}
```

### 4. Style & Colors

Edit `tailwind.config.js` to adjust:
- `ayurveda-green`: Primary color
- `ayurveda-gold`: Accent color
- `ayurveda-cream`: Background color

---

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

**Response:**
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

---

## Testing Checklist

- [ ] Quiz displays on product page
- [ ] Can select both questions
- [ ] Submit button works
- [ ] Recommendation appears
- [ ] Back button returns to product
- [ ] Mobile responsive (test on phone)
- [ ] Load spinner shows during API call
- [ ] Error message appears if API fails
- [ ] "Add to cart" button works

---

## Troubleshooting

**Quiz not displaying**
- Check iframe URL is correct
- Verify Vercel deployment is live
- Check browser console for CORS errors

**Recommendation not loading**
- Check API URL is correct in settings
- Verify `/api/recommend` endpoint is responding
- Look at Network tab in DevTools

**Styling issues**
- Clear Shopify theme cache: Theme → Refresh
- Check Tailwind classes are compiled
- Verify CSS files are loaded

---

## Support

For issues, check:
1. Console errors (F12 → Console)
2. Network requests (F12 → Network)
3. Vercel deployment logs: https://vercel.com/dashboard
4. README.md for technical details

