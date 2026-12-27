const { holidayPathFor, pathFor } = require('../config/routes.config')
const { getSelectableYears, PROVINCE_IDS } = require('../config/vars.config')
const { getCurrentHolidayYear } = require('../dates')
const { getProvinceIdOrFederalString } = require('../utils')

const pages = [
  'provinces',
  'about',
  'api',
  'sources',
  'federallyRegulated',
  'optionalHolidays',
  'addHolidays',
]

const regions = [{}, { federal: true }, ...PROVINCE_IDS.map((provinceId) => ({ provinceId }))]

module.exports = (_req, res) => {
  const paths = []

  for (const locale of ['en', 'fr']) {
    // Informational pages
    for (const page of pages) {
      paths.push(pathFor(page, { locale }))
    }

    // Holiday pages for every supported region and year
    for (const region of regions) {
      const currentYear = getCurrentHolidayYear(getProvinceIdOrFederalString(region))

      for (const year of getSelectableYears(currentYear)) {
        // The current holiday year's canonical URL has no year.
        paths.push(
          holidayPathFor({
            ...region,
            locale,
            year: year === currentYear ? undefined : year,
          }),
        )
      }
    }
  }

  const urls = paths.map((path) => `  <url><loc>https://canada-holidays.ca${path}</loc></url>`)

  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`)
}
