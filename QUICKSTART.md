# Quick Start - Serverless Setup Guide

## 🚀 Deploy Your App for Everyone in 5 Minutes

### Step 1: Get Your Groq API Key
1. Go to https://console.groq.com
2. Sign up (free)
3. Create an API key
4. Copy it (you'll need this soon)

### Step 2: Deploy on Vercel (Easiest - Completely Free)

**Method A: Using GitHub (Recommended)**

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Add serverless setup"
   git remote add origin https://github.com/YOUR_USERNAME/raib.git
   git push
   ```

2. Go to **https://vercel.com**
3. Click **"New Project"**
4. Import from GitHub
5. When asked for environment variables:
   - Add `GROQ_API_KEY` = (paste your Groq key)
6. Click **"Deploy"** ✅

**That's it!** You'll get a URL like: `https://raib-abc123.vercel.app`

---

**Method B: Using Vercel CLI (If no GitHub)**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from your project folder
vercel

# Add environment variable when prompted:
# GROQ_API_KEY = your_groq_api_key
```

### Step 3: Test Your App

Open your deployed URL in a browser - it works! 🎉

---

## 📁 What Changed?

- **New folder `api/`** → Contains the serverless function (`ask.js`)
- **`vercel.json`** → Configuration for Vercel
- **`frontend/script.js`** → Updated to work with both local and deployed versions
- **`DEPLOYMENT.md`** → Full documentation

---

## 💻 For Local Development

Want to test locally first?

```bash
# Install dependencies
cd backend
npm install

# Start backend server
npm start

# In another terminal, open frontend
cd frontend
# Open index.html in browser or
npx http-server

# Backend runs at: http://localhost:3000
# Frontend requests go to /ask endpoint automatically
```

---

## 🌍 How Everyone Can Use It

Once deployed:
- **URL**: `https://your-app.vercel.app`
- Share this link with anyone
- They can access it from their phone, laptop, etc.
- Works offline-free after first load (PWA-ready)
- No installation needed

---

## 🛡️ Security

Your Groq API key is **never exposed** to the browser:
- Key stays on Vercel's servers only
- Frontend calls `/api/ask` securely
- Browser never sees the API key

---

## 💰 Cost: **$0/Month**

- Vercel: Free tier (100GB bandwidth/month)
- Groq API: Free tier (available)
- Hosting: Free

---

## ❓ Troubleshooting

**"API key not configured"** error?
- Check Vercel dashboard → Settings → Environment Variables
- Make sure `GROQ_API_KEY` is added
- Redeploy after adding it

**App loads but questions don't work?**
- Check browser console for errors (F12)
- Make sure environment variable is set in Vercel

**Still having issues?**
- See full guide: `DEPLOYMENT.md`

---

## 🎉 You're Done!

Your app is live. Share the link and everyone can use it!

Need help? See `DEPLOYMENT.md` for detailed instructions.
