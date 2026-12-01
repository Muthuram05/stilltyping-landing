import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Site } from './Site'
import { publicPages, unlistedPages, notFoundMetadata } from './content'

export { publicPages, unlistedPages }

export function renderPage(pathname: string) {
  const metadata = [...publicPages, ...unlistedPages].find(page => page.path === pathname) ?? notFoundMetadata
  return { ...metadata, html: renderToString(<StrictMode><Site pathname={pathname} /></StrictMode>), noindex: !publicPages.includes(metadata) }
}
