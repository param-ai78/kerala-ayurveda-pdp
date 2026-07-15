# Quickstart Guide

## Get Running in 3 Steps

### 1. Install Dependencies
```bash
cd C:\Users\Dell\kerala-ayurveda-pdp
npm install
```
⏱️ ~2 min (downloads ~200MB)

### 2. Run Local Dev Server
```bash
npm run dev
```
✅ Visit `http://localhost:3000`

### 3. Test the Quiz
- Click **"Find Your Perfect Dose"**
- Answer 2 questions
- Get personalized recommendation from API

---

## Publish to GitHub (5 minutes)

### Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `kerala-ayurveda-pdp`
3. **Description**: "Shopify PDP enhancement with AI recommendation quiz"
4. **Public** (so hiring managers can see it)
5. Click **Create repository**

### Push Code

```bash
cd C:\Users\Dell\kerala-ayurveda-pdp
git config --global user.email "parmanand7876@gmail.com"
git config --global user.name "Your Name"
git add .
git commit -m "Initial commit: Kerala Ayurveda PDP with recommendation quiz"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kerala-ayurveda-pdp.git
git push -u origin main
```

✅ Your code is now on GitHub!

---

## Deploy to Vercel (2 minutes)

### 1. Connect GitHub

```bash
npm install -g vercel
vercel login
```

### 2. Deploy

```bash
cd C:\Users\Dell\kerala-ayurveda-pdp
vercel
```

Follow prompts:
- **Project name**: kerala-ayurveda-pdp
- **Framework**: Next.js
- **Deploy**: Yes

✅ Your API is now live at `https://kerala-ayurveda-pdp.vercel.app`

---

## Key Files to Know

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main PDP UI with quiz |
| `lib/recommend.ts` | Recommendation logic (testable) |
| `app/api/recommend/route.ts` | API endpoint |
| `lib/recommend.test.ts` | Test suite |
| `README.md` | Full documentation |
| `AI_USAGE_NOTE.md` | How I used AI |

---

## Run Tests

```bash
npm test
```

Expected: 6 passing tests ✅

---

## What's Included

✅ Fully functional quiz → API → recommendation flow
✅ Tailwind styling (no design fluff)
✅ Input validation with Zod
✅ Error handling
✅ Jest test suite
✅ Shopify deployment docs
✅ Clear README

---

## Next: Customize

1. **Change product**: Update `PRODUCT` object in `app/page.tsx`
2. **Add questions**: Extend quiz in `app/page.tsx`
3. **Adjust recommendations**: Edit `lib/recommend.ts`
4. **Add Shopify API**: Replace mocked product data with real queries

---

## Troubleshooting

**`npm command not found`**
- Install Node.js from [nodejs.org](https://nodejs.org)
- Restart terminal

**`git command not found`**
- Install Git from [git-scm.com](https://git-scm.com)
- Restart terminal

**`Port 3000 in use`**
```bash
npm run dev -- -p 3001
```

**Tests fail**
```bash
rm -r node_modules .next
npm install
npm test
```

---

## Questions?

- **API docs**: See README.md "API Documentation" section
- **Shopify setup**: See README.md "Shopify Deployment" section
- **Code walkthrough**: Check comments in `app/page.tsx` and `lib/recommend.ts`

Good luck! 🚀
