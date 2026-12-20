Local Cafe Finder - logo pack
==============================

Colors
- Cafe Brown: #744A32
- White: #FFFFFF

Files
- favicon.ico                 Browser favicon (16, 32, 48)
- favicon-16x16.png / favicon-32x32.png / favicon-48x48.png
- apple-touch-icon.png        180x180, for iOS home screen
- logo-192.png / logo-512.png PWA / app icons
- logo-app-icon.png           Full-size 1600x1600 app icon, transparent corners
- logo-transparent-brown.png  Pin only, transparent background - use on white/light headers
- logo-transparent-white.png  Pin only, transparent background - use on cafe-brown/dark headers

Vite usage
Put the favicon/icon files in your project's public/ folder, then add to index.html:

<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

In React, for a header logo:
import logo from './assets/logo-transparent-brown.png'
<img src={logo} alt="Local Cafe Finder" />
