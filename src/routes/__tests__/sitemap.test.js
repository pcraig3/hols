const cheerio = require('cheerio')
const request = require('supertest')

const { getSelectableYears, PROVINCE_IDS } = require('../../config/vars.config')
const app = require('../../server')

describe('Test sitemap', () => {
  const origin = 'https://canada-holidays.ca'

  afterEach(() => {
    jest.restoreAllMocks()
  })

  const getUrls = async () => {
    const response = await request(app)
      .get('/sitemap.xml')
      .expect(200)
      .expect('Content-Type', /xml/)

    const $ = cheerio.load(response.text, { xml: true })

    return $('urlset > url > loc')
      .map((_, el) => $(el).text())
      .get()
  }

  test('includes only the default picker years without duplicates', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2027-06-15T12:00:00Z'))

    const urls = await getUrls()
    const regions = PROVINCE_IDS.length + 2 // Canada and federal
    const count = 2 * (7 + regions * getSelectableYears(2027).length)

    expect(urls).toHaveLength(count)
    expect(new Set(urls).size).toBe(count)

    // Last year through five years ahead.
    expect(urls).toContain(`${origin}/2026`)
    expect(urls).toContain(`${origin}/fr/provinces/QC/2032`)

    // Supported years outside the picker are excluded.
    expect(urls).not.toContain(`${origin}/2025`)
    expect(urls).not.toContain(`${origin}/fr/provinces/QC/2033`)
  })

  test('the picker window rolls over separately for each region', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-27T17:00:00Z'))

    const urls = await getUrls()

    // Ontario is still in 2026.
    expect(urls).toContain(`${origin}/provinces/ON/2025`)
    expect(urls).not.toContain(`${origin}/provinces/ON/2032`)

    // BC has already rolled over to 2027.
    expect(urls).not.toContain(`${origin}/provinces/BC/2025`)
    expect(urls).toContain(`${origin}/provinces/BC/2032`)
  })

  test('includes English and French informational pages', async () => {
    const urls = await getUrls()

    expect(urls).toContain(`${origin}/about`)
    expect(urls).toContain(`${origin}/fr/a-propos`)
    expect(urls).toContain(`${origin}/sources`)
    expect(urls).toContain(`${origin}/fr/sources`)
    expect(urls).toContain(`${origin}/api`)
    expect(urls).toContain(`${origin}/fr/api`)
  })

  test('excludes English aliases, feedback, API data and calendars', async () => {
    const urls = await getUrls()

    const excluded = ['/en/', '/feedback', '/fr/commentaires', '/api/v1', '/ics', '/fr/ics']

    for (const path of excluded) {
      expect(urls.some((url) => url.startsWith(`${origin}${path}`))).toBe(false)
    }
  })

  test('uses canonical URLs during the year-end rollover', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-27T17:00:00Z'))

    const urls = await getUrls()

    // Canada still has Boxing Day remaining.
    expect(urls).toContain(`${origin}/`)
    expect(urls).not.toContain(`${origin}/2026`)
    expect(urls).toContain(`${origin}/2027`)

    // Ontario still has Boxing Day remaining.
    expect(urls).toContain(`${origin}/provinces/ON`)
    expect(urls).not.toContain(`${origin}/provinces/ON/2026`)
    expect(urls).toContain(`${origin}/provinces/ON/2027`)

    // BC has already rolled over to the following year.
    expect(urls).toContain(`${origin}/provinces/BC`)
    expect(urls).toContain(`${origin}/provinces/BC/2026`)
    expect(urls).not.toContain(`${origin}/provinces/BC/2027`)

    // French pages follow the same rules.
    expect(urls).toContain(`${origin}/fr/`)
    expect(urls).toContain(`${origin}/fr/provinces/BC/2026`)
    expect(urls).not.toContain(`${origin}/fr/provinces/BC/2027`)
  })
})
