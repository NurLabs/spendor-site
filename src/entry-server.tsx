import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { BASENAME } from './lib/basename'

export { NOT_FOUND, ROUTES, SITE } from './data/site'
export { structuredData } from './data/seo'

export const render = (route: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={BASENAME + route} basename={BASENAME || '/'}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
