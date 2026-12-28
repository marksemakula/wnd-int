import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { App } from './App'

const renderPage = (path: string) =>
  renderToString(<StaticRouter location={path}><App /></StaticRouter>)

describe('footer', () => {
  afterEach(() => vi.useRealTimers())

  test('shows the current year without an edit', () => {
    vi.useFakeTimers({ now: new Date(2027, 0, 1) })
    expect(renderPage('/')).toMatch(/©[^A-Z]*2027/)
  })

  test('credits Inzozi and lists the footer contacts', () => {
    const [, footer] = renderPage('/').split('<footer')
    expect(footer).toContain('href="https://www.inzozi.co"')
    expect(footer.match(/mailto:[^"]+/g)).toEqual(['mailto:david@wndinternational.com', 'mailto:wayne@wndinternational.com'])
    expect(footer).toContain('App Store')
    expect(footer).toContain('Google Play')
  })
})

describe('site pages', () => {
  test.each([
    ['/', 'from the factory', 'One agreement'],
    ['/products', 'TOPCon NG12-GG 805 (flagship)', '~2.28 MWh, 1–2 MW'],
    ['/projects', '240 kW technology hub microgrid', 'East Africa'],
    ['/assurance', 'IEC 61215', '8,000 cycles or 10 years'],
    ['/contact', 'natt@wndinternational.com', 'wayne@wndinternational.com'],
    ['/missing', 'could not be found', 'Return to the home page'],
  ])('%s shows its key facts and one main heading', (path, ...facts) => {
    const html = renderPage(path)
    facts.forEach((fact) => expect(html).toContain(fact))
    expect(html.match(/<h1/g)).toHaveLength(1)
  })
})
