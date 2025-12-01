# J-L-A-R Fleet Management PWA

A professional fleet management Progressive Web App built with Next.js, TypeScript, and Tailwind CSS. Designed for mobile-first experience and Android app conversion via Capacitor.

## Features

- **Role-based Access**: Fleet Manager, Driver, Admin roles
- **Real-time Fleet Monitoring**: Vehicle status, health metrics, locations
- **Driver Management**: Team coordination and assignment
- **Trip History**: Detailed driver trip logs
- **Alerts & Notifications**: Real-time operational alerts
- **Offline Support**: Service Worker for offline functionality
- **PWA Ready**: Installable on mobile and desktop
- **Android Ready**: Designed for Capacitor conversion

## Tech Stack

- **Framework**: Next.js 14+
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **PWA**: next-pwa
- **Mobile Wrapper**: Capacitor (for Android conversion)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Building

```bash
# Build for production
npm build

# Start production server
npm start

# Type checking
npm run type-check
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with PWA meta tags
│   ├── page.tsx            # Home page entry
│   └── globals.css         # Global styles
├── components/
│   └── FleetDashboard.tsx  # Main app component
├── public/
│   ├── manifest.json       # PWA manifest
│   └── icons/              # App icons (add 192x192 and 512x512)
├── next.config.js          # Next.js + PWA config
└── tailwind.config.js      # Tailwind configuration
```

## PWA Setup

### Add App Icons

Create these icon files in `public/icons/`:
- `icon-192x192.png` - 192x192 square icon
- `icon-512x512.png` - 512x512 square icon
- `maskable-icon-192x192.png` - Adaptive icon (maskable)
- `maskable-icon-512x512.png` - Adaptive icon (maskable)

### Add Screenshots

Create these in `public/screenshots/`:
- `screenshot-540x720.png` - Mobile screenshot
- `screenshot-1280x720.png` - Tablet screenshot

## Capacitor Setup (For Android/iOS)

### Install Capacitor

```bash
npm install @capacitor/core @capacitor/cli --save
npm install @capacitor/android @capacitor/ios --save-dev
```

### Initialize Capacitor

```bash
npx cap init
# App name: J-L-A-R Fleet
# App ID: com.jlar.fleet
```

### Build Web Assets

```bash
npm run build
npx cap sync
```

### Open Android Studio

```bash
npx cap open android
```

Then build and run on Android device/emulator.

## Usage

### As Fleet Manager
1. Select "Fleet Manager" at login
2. View fleet dashboard with status overview
3. Manage vehicles and drivers
4. View utilization reports
5. Monitor alerts

### As Driver
1. Select "Driver" at login
2. View assigned vehicle details
3. Start trip checklist
4. Report faults
5. View trip history

## Offline Support

The app includes a service worker that caches:
- Shell (HTML, CSS, JS)
- Images and assets
- API responses (configurable)

Works offline after first load, syncs data when reconnected.

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=https://api.jlar.com
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and feature requests, please use GitHub Issues.
