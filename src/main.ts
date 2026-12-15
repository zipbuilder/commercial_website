import { hydrate, mount } from 'svelte'
import './app.css'
import App from './App.svelte'

const app = import.meta.env.PROD
  ? hydrate(App, { target: document.body })
  : mount(App, { target: document.body })

export default app
