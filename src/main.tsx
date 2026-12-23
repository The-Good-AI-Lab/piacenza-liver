import { registerSW } from "virtual:pwa-register"
import { createRoot } from "react-dom/client"
import "@mantine/core/styles.css"
import "./styles/global.css"
import "./i18n/config"
import { App } from "./App"

const rootElement = document.getElementById("root")
if (!rootElement) {
  throw new Error("Root element not found")
}

// Exhibit controls use buttons and router navigation. Also cover future
// links in dynamic content and modals rendered outside the React root.
function preventExit(event: Event) {
  if (
    event
      .composedPath()
      .some((node) => node instanceof Element && node.matches("a, area[href]"))
  )
    event.preventDefault()
}
document.addEventListener("click", preventExit, true)
document.addEventListener("auxclick", preventExit, true)
for (const type of ["contextmenu", "dragstart", "dragover", "drop", "submit"]) {
  document.addEventListener(type, (event) => event.preventDefault(), true)
}

createRoot(rootElement).render(<App />)

if ("serviceWorker" in navigator) {
  registerSW({ immediate: true })
}
