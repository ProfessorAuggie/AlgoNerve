export type Theme = 'light' | 'dark'

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  const bar = document.querySelector<HTMLMetaElement>('[name="theme-color"]')
  if (bar) bar.content = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()
  try { localStorage.setItem('theme', theme) } catch { /* The current page still updates. */ }
  window.dispatchEvent(new Event('theme-changed'))
}
export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}
