# Vercel Deployment Troubleshooting

## What I Just Fixed

**Problem**: Vercel deployments failing after adding PWA support
**Cause**: `output: 'standalone'` mode conflicts with `next-pwa` on Vercel
**Solution**: Removed `output: 'standalone'` from `next.config.ts`

Vercel automatically handles the output mode, so we don't need to specify it.

---

## Check Deployment Status

1. Go to: https://vercel.com/dashboard
2. Find your project (TestappV2)
3. Check the latest deployment
4. If it's still failing, check the build logs

---

## Common Vercel PWA Issues & Fixes

### Issue 1: Build Fails with TypeScript Error
**Error**: `Could not find a declaration file for module 'next-pwa'`

**Fix**: ✅ Already fixed!
- Created `next-pwa.d.ts` file with type declarations
- This file is already committed

### Issue 2: Service Worker Not Found (404)
**Error**: `Failed to register service worker: 404`

**Possible causes**:
1. PWA disabled in development (this is correct - only works in production)
2. Build didn't generate service worker

**Fix**:
- Make sure `disable: process.env.NODE_ENV === 'development'` is in config
- Check Vercel build logs for `[PWA]` messages
- Look for: `> [PWA] Service worker: /Users/.../public/sw.js`

### Issue 3: Manifest.json 404
**Error**: Browser console shows manifest.json not found

**Fix**:
- Verify `/public/manifest.json` exists
- Check it's not in `.gitignore`
- Redeploy to Vercel

### Issue 4: Icons Not Loading
**Error**: Console warnings about icon files

**Current status**: Using SVG placeholders
**TODO**: Replace with PNG files for production

**Fix**:
1. Create `icon-192x192.png` and `icon-512x512.png`
2. Update `manifest.json` to use `.png` instead of `.svg`
3. Commit and push

---

## Verify Deployment is Working

### Step 1: Check Build Succeeded
1. Go to Vercel dashboard
2. Open your project
3. Check latest deployment status
4. Should say "Ready" with green checkmark

### Step 2: Check Service Worker
1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Open Chrome DevTools (F12)
3. Go to **Application** tab
4. Click **Service Workers** in left sidebar
5. Should see service worker registered

### Step 3: Check Manifest
1. In DevTools, go to **Application** → **Manifest**
2. Should show your app name, icons, theme color
3. No errors should appear

### Step 4: Test Install
1. On Android Chrome, visit your Vercel URL
2. Look for install banner or menu option
3. Tap "Install" or "Add to Home Screen"

---

## If Deployment Still Fails

### Get the Exact Error

1. Go to Vercel dashboard
2. Click on failed deployment
3. Click "View Build Logs"
4. Scroll to the error
5. Copy the full error message

### Common Error Messages

#### "Module not found: Can't resolve 'next-pwa'"
**Fix**:
```bash
npm install next-pwa
git add package.json package-lock.json
git commit -m "Add next-pwa to dependencies"
git push
```

#### "Build exceeded maximum duration"
**Fix**: Vercel free tier has 10-minute build limit
- Shouldn't be an issue for this app
- Check for infinite loops in build

#### "Function invocation failed"
**Fix**: Usually means environment variables missing
- Go to Vercel project settings
- Storage → Connect your KV database
- Ensure KV_REST_API_URL and KV_REST_API_TOKEN are set

---

## Force Rebuild on Vercel

If changes aren't deploying:

1. Go to Vercel dashboard
2. Deployments tab
3. Click "..." on latest deployment
4. Click "Redeploy"
5. Check "Use existing build cache" is UNCHECKED
6. Click "Redeploy"

---

## Check Local Build Works

Before pushing to Vercel, verify locally:

```bash
# Clean build
rm -rf .next
npm run build

# Should see PWA messages:
# > [PWA] Service worker: .../public/sw.js
# ✓ Compiled successfully

# If build fails locally, fix before pushing
```

---

## Environment Variables on Vercel

Make sure these are set:

1. Go to Vercel project settings
2. Go to **Storage** tab
3. Click your KV database
4. Click **Connect to Project**
5. Select your project
6. Click **Connect**

This automatically adds:
- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`

---

## Still Not Working?

### Check These:

- [ ] Latest code is pushed to GitHub
- [ ] Vercel is connected to GitHub repo
- [ ] KV database is connected to project
- [ ] Build logs show no errors
- [ ] Deployment shows "Ready" status
- [ ] Visit site in incognito to avoid cache

### Nuclear Option (Last Resort):

1. Delete `.next` folder locally
2. Delete `node_modules` locally
3. Run `npm install`
4. Run `npm run build`
5. If works locally, push to Vercel
6. On Vercel, trigger fresh deployment

---

## Current Config (What Should Work)

**next.config.ts**:
```typescript
import withPWA from 'next-pwa'

export default withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development',
})({})
```

**Key points**:
- No `output: 'standalone'` (removed - was causing issues)
- PWA disabled in dev mode (correct)
- Service worker goes to `/public/`

---

## Success Checklist

When deployment works, you should see:

✅ Vercel deployment shows "Ready"
✅ No errors in build logs
✅ PWA messages appear in build logs
✅ Site loads at Vercel URL
✅ Service worker registered (check DevTools)
✅ Manifest loads without errors
✅ Install prompt appears on Android Chrome

---

## Quick Test on Android

1. Visit: `https://your-app.vercel.app/map`
2. Look for install banner at bottom
3. Or menu → "Install app"
4. Install it
5. Check home screen for icon
6. Open from home screen
7. Should open fullscreen (no browser UI)

---

## Notes

- **PWA only works on HTTPS** (Vercel provides this automatically)
- **PWA disabled on localhost** (by design for easier development)
- **Icons are placeholders** - replace with PNG for production
- **First install may take a moment** - service worker needs to register

---

If you're still having issues after trying these steps, share:
1. The exact error from Vercel build logs
2. Your Vercel deployment URL
3. Screenshot of the error (if visual issue)
