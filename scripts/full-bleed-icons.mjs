// The iOS and Android home-screen icons, cropped from public/favicon.svg.
//
// Both systems round the icon themselves, so these need the art to reach every edge
// instead of the favicon's rounded tile. The drawing continues past the tile, so a
// different viewBox is enough to reframe it. Run through `npm run pwa-assets`.
import { readFile, writeFile } from 'node:fs/promises'
import { generateMaskableAsset } from '@vite-pwa/assets-generator/api'

const PUBLIC = new URL('../public/', import.meta.url)

const icons = [
  { file: 'apple-touch-icon-180x180.png', size: 180, viewBox: '0 0 64 64' },
  // Android can crop to a circle 80% as wide as the icon, so zoom out until the ears
  // fit inside it.
  { file: 'maskable-icon-512x512.png', size: 512, viewBox: '-6 -10 76 76' },
]

const source = await readFile(new URL('favicon.svg', PUBLIC), 'utf8')

function replaceOnce(svg, from, to) {
  if (svg.match(new RegExp(from, 'g'))?.length !== 1) {
    throw new Error(`Expected exactly one ${from} in public/favicon.svg`)
  }
  return svg.replace(new RegExp(from), to)
}

for (const { file, size, viewBox } of icons) {
  let svg = replaceOnce(source, ' clip-path="url\\(#tile\\)"', '')
  svg = replaceOnce(svg, '<rect id="edge"[^>]*/>', '')
  svg = replaceOnce(
    svg,
    'viewBox="0 0 64 64"',
    `width="${size}" height="${size}" viewBox="${viewBox}"`,
  )
  const image = await generateMaskableAsset('png', Buffer.from(svg), size, { padding: 0 })
  await writeFile(new URL(file, PUBLIC), await image.toBuffer())
  console.log(`Generated ${file}`)
}
