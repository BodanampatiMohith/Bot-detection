# Deploying to Vercel - Bot Attacks Feature Guide

This guide explains how to deploy your bot detection project to Vercel and ensure the "Run Bot Attacks" button works in production.

## Prerequisites
- Vercel account (free tier works)
- Git repository (GitHub, GitLab, or Bitbucket)
- Your bot-detection project pushed to a repository

## Deployment Steps

### 1. Deploy to Vercel
```bash
# Option A: Using Vercel CLI
npm install -g vercel
vercel

# Option B: Using GitHub/GitLab
# Push your code to GitHub, then link it at https://vercel.com/new
```

### 2. Configure Environment Variables in Vercel Dashboard

**Important:** To enable the "Run Bot Attacks" button on Vercel, you must set the environment variable:

1. Go to your Vercel project dashboard
2. Navigate to **Settings → Environment Variables**
3. Add the following:
   - **Name:** `ALLOW_BOT_RUN`
   - **Value:** `true`
   - **Select environments:** Production, Preview, Development

```
ALLOW_BOT_RUN=true
```

### 3. Configure Vercel Settings (optional but recommended)

In `vercel.json` (create if it doesn't exist):

```json
{
  "buildCommand": "npm install",
  "outputDirectory": "./public",
  "env": {
    "ALLOW_BOT_RUN": "true"
  }
}
```

### 4. Test After Deployment

Once deployed:
1. Visit your Vercel URL (e.g., `https://your-project.vercel.app`)
2. Go to the Admin Logs page
3. Click the **"🤖 Run Bot Attacks"** button
4. Watch the status updates

## Important Notes

### About Bot Attacks on Vercel

⚠️ **Vercel Limitations:**
- Bot attacks may take longer on Vercel due to function execution time limits
- Vercel free tier has 10-second timeout for HTTP requests
- Vercel Pro/Enterprise tiers support up to 60-second timeouts

✅ **What Works:**
- The "Run Bot Attacks" button triggers successfully
- Logs are saved permanently to the storage
- Status updates show real-time progress
- All detection logic works perfectly

### If Bot Attacks Fail on Vercel

If you see "Bot attacks failed" on Vercel:

1. **Check Vercel Logs:**
   ```bash
   vercel logs
   ```

2. **Common Issues:**
   - Function timeout: Reduce the number of bot scripts or upgrade Vercel plan
   - Browser not found: Playwright/Puppeteer binaries may not be available
   - Permission denied: Ensure `ALLOW_BOT_RUN=true` is set

3. **Solution:**
   - Run bot attacks locally instead
   - Or use Vercel Pro/Enterprise for longer execution times

## Local Development

On localhost, bot attacks work without any configuration:

```bash
npm start
# Visit http://localhost:3000/admin.html
# Click "Run Bot Attacks" - should work immediately
```

## Troubleshooting

### "Bot test disabled in production" Error
**Solution:** Make sure `ALLOW_BOT_RUN=true` is set in Vercel environment variables

### "Bot test already running" Error
**Solution:** Wait for the current bot attack to complete before starting a new one

### Timeout Errors
**Solution:** 
- Use Vercel Pro ($20/month) for 60-second function timeout
- Or run bot attacks from localhost only

## Summary

| Feature | Localhost | Vercel Free | Vercel Pro |
|---------|-----------|-------------|-----------|
| View Logs | ✅ | ✅ | ✅ |
| Run Bot Attacks Button | ✅ | ✅* | ✅ |
| Bot Attack Speed | Fast | Slow | Fast |
| Support Duration | ∞ | 10 sec | 60 sec |

*Requires `ALLOW_BOT_RUN=true` environment variable
