import {
  appleSplashScreenSizes,
  createAppleSplashScreens,
  defineConfig,
  minimal2023Preset,
  type AppleDeviceSize,
} from '@vite-pwa/assets-generator/config'

// Launch screens for the installed iOS app: the icon on the app's background colour
// (light and dark), so opening it doesn't flash white. Many devices share a screen
// size, so generate each size once. Skips the 4" iPhone SE, which can't run iOS 16+.
const splashSizes: Record<string, AppleDeviceSize> = {}
for (const size of Object.values(appleSplashScreenSizes) as AppleDeviceSize[]) {
  if (size.width < 750) continue
  splashSizes[`${size.width}x${size.height}`] = size
}

// app-icon.svg draws its own rounded tile, so nothing here adds a background to it. The
// iOS and Android home-screen icons are cropped differently, and favicon.ico comes from
// the simpler favicon.svg, so scripts/icons.mjs makes those.
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    transparent: { ...minimal2023Preset.transparent, favicons: [] },
    maskable: { ...minimal2023Preset.maskable, sizes: [] },
    apple: { ...minimal2023Preset.apple, sizes: [] },
    appleSplashScreens: createAppleSplashScreens(
      {
        // The icon is (1 - padding) of the screen's shorter side.
        padding: 0.7,
        // Same as --color-bg in src/styles/tokens.css.
        resizeOptions: { background: '#fff8f1', fit: 'contain' },
        darkResizeOptions: { background: '#1e1a2b', fit: 'contain' },
        linkMediaOptions: { log: true, addMediaScreen: true, basePath: '/' },
        name: (landscape, size, dark) =>
          `splash/${landscape ? 'landscape' : 'portrait'}-${dark ? 'dark' : 'light'}-${size.width}x${size.height}.png`,
      },
      [],
      splashSizes,
    ),
  },
  images: ['public/app-icon.svg'],
})
