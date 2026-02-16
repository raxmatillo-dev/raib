# RAIB - Serverless Deployment Guide

This project is configured for serverless deployment on **Vercel** (free tier available).

## Quick Deploy on Vercel (Easiest)

### Option 1: Deploy with GitHub (Recommended)

1. **Push your project to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/raib.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select "Add .env.local" and add:
     - `GROQ_API_KEY`: Your Groq API key
   - Click "Deploy"

3. **Update your frontend:**
   - After deployment, you'll get a URL like `https://raib-xyz.vercel.app`
   - Update `frontend/script.js` line 124:
     ```javascript
     const API_URL = "https://raib-xyz.vercel.app/api/ask";
     const response = await fetch(API_URL, {
     ```

### Option 2: Deploy with Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **During setup:**
   - Link to your GitHub account
   - Add environment variable: `GROQ_API_KEY`
   - Follow the prompts

### Option 3: Deploy on Netlify (Free Alternative)

1. **Create netlify.toml:**
   ```toml
   [build]
     command = "npm run build"
     publish = "public"
     functions = "api"
   
   [[redirects]]
     from = "/api/*"
     to = "/.netlify/functions/:splat"
     status = 200
   ```

2. **Go to [netlify.com](https://netlify.com)**
   - Connect your GitHub repo
   - Add environment variable: `GROQ_API_KEY`
   - Deploy

## How It Works

- **Frontend** (React/Vanilla JS): Runs on Vercel's CDN
- **Backend** (Serverless Function): `api/ask.js` runs only when needed
- **No traditional server required**: Scales automatically, pay only for what you use
- **Free tier**: ~1M requests/month on Vercel

## Environment Variables Setup

Your deployed app needs the `GROQ_API_KEY`:

1. Get your API key from [groq.com](https://console.groq.com)
2. In Vercel/Netlify dashboard:
   - Go to Settings → Environment Variables
   - Add: `GROQ_API_KEY` = `your_key_here`
3. Redeploy the project

## Frontend Configuration

The `script.js` uses `http://localhost:3000/ask` for local development. 

For production, update this to your deployed URL:

```javascript
// Line 124 in frontend/script.js
const API_URL = "https://your-deployed-url.vercel.app/api/ask";

const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        question: text,
        subject: currentSubject
    })
});
```

## Testing Locally

```bash
# Install dependencies
npm install

# Run frontend locally
cd frontend
npm start

# The serverless function will be available at http://localhost:3000/api/ask
```

## What's Included

- ✅ Serverless function for handling AI requests
- ✅ CORS enabled for all origins
- ✅ Request validation
- ✅ Environment variable security
- ✅ Error handling
- ✅ Free tier compatibility

## Cost

- **Vercel**: Free tier includes 100 GB bandwidth/month, 1M serverless function invocations
- **Groq API**: Free tier with rate limits
- **Total**: **$0/month** for hobby projects

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Groq Docs: https://console.groq.com/docs
- Environment Variables: https://vercel.com/docs/concepts/projects/environment-variables
