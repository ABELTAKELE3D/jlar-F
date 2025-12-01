# Setup Guide for JLAR Fleet PWA

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
# http://localhost:3000
```

## Development

```bash
# Watch mode with hot reload
npm run dev

# Type checking
npm run type-check

# Build for production
npm build
npm start
```

## PWA Configuration

### 1. Add App Icons

You need to create or add PNG icons to `public/icons/`:

- **icon-192x192.png** - Square app icon
- **icon-512x512.png** - Square app icon
- **maskable-icon-192x192.png** - Adaptive icon (Android 8+)
- **maskable-icon-512x512.png** - Adaptive icon (Android 8+)

The icons should:
- Be PNG format
- Be square (192x192 and 512x512)
- Have app branding/logo
- Maskable icons should have 20% safe zone padding

**Quick option**: Use an online tool like [maskable.app](https://maskable.app) to convert your icon.

### 2. Add App Screenshots

Create `public/screenshots/`:

- **screenshot-540x720.png** - Mobile portrait (540x720)
- **screenshot-1280x720.png** - Tablet landscape (1280x720)

### 3. Test PWA

**Chrome DevTools**:
1. Open DevTools (F12)
2. Go to **Application** tab
3. Check **Manifest** - should show green checkmarks
4. Check **Service Workers** - registered and active

**Install the App**:
- On desktop: Click install icon in address bar
- On mobile: Browser menu > "Install app" or "Add to Home Screen"

## Converting to Android App with Capacitor

### Step 1: Build Web

```bash
npm run build
```

### Step 2: Install Capacitor

```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android --save-dev
```

### Step 3: Initialize Capacitor

```bash
npx cap init
# When prompted:
# App name: J-L-A-R Fleet
# App ID: com.jlar.fleet
# Web dir: out (or .next - depends on your build)
```

This creates:
- `capacitor.config.ts` - Capacitor configuration
- `android/` - Android project folder

### Step 4: Sync Web Assets

```bash
# After each build, sync assets to Android
npx cap sync
```

### Step 5: Open Android Studio

```bash
npx cap open android
```

This opens Android Studio with your project ready to:
- Build the APK
- Deploy to emulator
- Deploy to device
- Code sign for Play Store

### Step 6: Build APK (Android Studio)

1. **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. Wait for build to complete
3. APK will be in `android/app/debug/` or `android/app/release/`

Or use command line:

```bash
cd android
./gradlew assembleDebug
# Find APK in: app/build/outputs/apk/debug/app-debug.apk
```

## Project Configuration Files

### next.config.js
Enables PWA features and optimizations:
- Service worker generation
- Asset caching
- Workbox configuration

### tailwind.config.js
Tailwind CSS configuration:
- Custom colors
- Animations
- Responsive design

### manifest.json
PWA manifest:
- App name, icons, colors
- Display mode (standalone)
- Theme and background colors
- App categories

## Troubleshooting

### "Service Worker not registered"
- Check browser console for errors
- Make sure app is served over HTTPS (or localhost)
- Next.js PWA only works in production build

### "App not installable"
- Check DevTools → Application → Manifest
- Ensure all icons are present and valid
- Verify manifest.json is valid JSON
- Check `display: "standalone"` in manifest

### "Capacitor sync fails"
- Run `npm run build` first
- Make sure build output folder exists
- Check capacitor.config.ts has correct `webDir`

### "Android build fails"
- Install Java Development Kit (JDK) 11+
- Install Android SDK
- Accept Android SDK licenses: `sdkmanager --licenses`
- Check Android Studio settings for SDK path

## API Integration

To connect to a real backend:

1. Create `.env.local`:
```
NEXT_PUBLIC_API_URL=https://api.jlar.com
```

2. Create `lib/api.ts`:
```typescript
export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchVehicles() {
  const res = await fetch(`${API_URL}/vehicles`);
  return res.json();
}
```

3. Use in components:
```typescript
import { fetchVehicles } from '@/lib/api';

// In useEffect hook:
const vehicles = await fetchVehicles();
```

## Deployment

### Vercel (Recommended for Next.js)

```bash
npm i -g vercel
vercel
```

### Other Platforms

- **Netlify**: Drag and drop `out/` folder or use Netlify CLI
- **Firebase Hosting**: Follow Firebase deployment guide
- **AWS S3 + CloudFront**: Use AWS CLI or CDK

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Run dev server: `npm run dev`
3. ⭕ Add app icons to `public/icons/`
4. ⭕ Add screenshots to `public/screenshots/`
5. ⭕ Test PWA installation in DevTools
6. ⭕ Set up Capacitor for Android
7. ⭕ Connect to backend API
8. ⭕ Deploy to production

## Resources

- [Next.js PWA](https://github.com/shadowwalker/next-pwa)
- [Capacitor Docs](https://capacitorjs.com)
- [PWA Checklist](https://web.dev/pwa-checklist/)
- [Android App Publishing](https://developer.android.com/guide/app-bundle)
