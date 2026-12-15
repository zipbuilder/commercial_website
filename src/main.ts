import { hydrate, mount } from 'svelte'
import './app.css'
import App from './App.svelte'

const app = import.meta.env.PROD
  ? hydrate(App, { target: document.body })
  : mount(App, { target: document.body })

// The design kit reads the DOM on import. Mount the components first.
const modules = ['system.js', 'layout/layout.js', 'motion/motion.js']
for (const module of modules) {
  const url = '/taste/' + module
  import(/* @vite-ignore */ url).catch(error => console.error(url, error))
}

export default app
