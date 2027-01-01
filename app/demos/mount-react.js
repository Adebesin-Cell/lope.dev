import { createElement } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { AccentPicker } from './AccentPicker.jsx'

/** @param {HTMLElement} host */
export function mountReact(host) {
  const root = createRoot(host)
  flushSync(() => root.render(createElement(AccentPicker)))
  return () => root.unmount()
}
