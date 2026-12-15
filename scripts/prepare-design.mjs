import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

// Keep the source kit intact. Its ES modules resolve sibling files at runtime.
// Only ship the assets used here, excluding the demos, photos and design tools.
const source = '.agents/skills/design-taste-frontend/assets'
const assets = [
  'system.css',
  'system.js',
  'ui/cards.css',
  'ui/base.css',
  'ui/ui.js',
  'motion/motion.js',
  'motion/motion.css',
  'backgrounds/backgrounds.css',
  'backgrounds/backgrounds.js',
  'layout/layout.css',
  'layout/layout.js',
  'effects/fx.js',
  'effects/gradient-mesh/effect.js',
  'moments/moments.js',
  'moments/lib.js',
  'moments/pinned-chapters/moment.css',
  'moments/pinned-chapters/moment.js',
]

for (const asset of assets) {
  const target = join('public/taste', asset)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(join(source, asset), target)
}
