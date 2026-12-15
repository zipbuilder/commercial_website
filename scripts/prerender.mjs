import { readFile, writeFile } from 'node:fs/promises'
import { render } from 'svelte/server'
import { build } from 'vite'

// Render the landing page at build time so links, previews and the form work
// before JavaScript loads. The client hydrates the same Svelte components.
const outDir = 'node_modules/.tmp/zipbuilder'
await build({
  build: {
    ssr: 'src/App.svelte',
    outDir,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'page.mjs' } }
  }
})

const { default: App } = await import('../' + outDir + '/page.mjs')
const { body } = render(App)
const shell = await readFile('dist/index.html', 'utf8')
if (!shell.includes('<!--app-html-->') || !body.includes('<main')) {
  throw new Error('Unable to prerender the landing page')
}
await writeFile('dist/index.html', shell.replace('<!--app-html-->', () => body))
