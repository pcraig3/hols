const cheerio = require('cheerio')
const render = require('preact-render-to-string')

const ads = require('../../config/ads.config')
const { html } = require('../../utils')
const AdBanner = require('../AdBanner')


const originalEnv = process.env.NODE_ENV

const renderBanner = (props = {}) =>
  cheerio.load(render(html`<${AdBanner} ...${props} />`))

afterEach(() => {
  process.env.NODE_ENV = originalEnv
  ads.enabled = true
  ads.banners.top.enabled = true
  ads.banners.bottom.enabled = true
})

test('renders an English placeholder outside production', () => {
  process.env.NODE_ENV = 'development'

  const $ = renderBanner()

  expect($('aside').text()).toContain('Advertisement placeholder')
  expect($('ins.adsbygoogle').length).toBe(0)
  expect($('script').length).toBe(0)
})

test('renders a French placeholder outside production', () => {
  process.env.NODE_ENV = 'development'

  const $ = renderBanner({ locale: 'fr' })

  expect($('aside').text()).toContain('Emplacement publicitaire')
})

test.each([
  ['top', '2636383451'],
  ['bottom', '4258963021'],
])('renders the correct production slot for %s', (position, slot) => {
  process.env.NODE_ENV = 'production'

  const $ = renderBanner({ position })
  const ad = $('ins.adsbygoogle')

  expect(ad.length).toBe(1)
  expect(ad.attr('data-ad-client')).toBe(ads.client)
  expect(ad.attr('data-ad-slot')).toBe(slot)
  expect(ad.attr('data-ad-format')).toBeUndefined()
  expect(ad.attr('data-full-width-responsive')).toBeUndefined()
  expect($('script').length).toBe(1)
})

test('does not render when manual ads are disabled', () => {
  ads.enabled = false

  const $ = renderBanner()

  expect($('aside').length).toBe(0)
})

test('does not render when the placement is disabled', () => {
  ads.banners.bottom.enabled = false

  const $ = renderBanner({ position: 'bottom' })

  expect($('aside').length).toBe(0)
})

test('does not render for an unknown placement', () => {
  const $ = renderBanner({ position: 'unknown' })

  expect($('aside').length).toBe(0)
})
