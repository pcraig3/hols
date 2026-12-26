const MIN_YEAR = 2012
const MAX_YEAR = 2042

const ALLOWED_YEARS = Array.from({ length: MAX_YEAR - MIN_YEAR + 1 }, (_, i) => MIN_YEAR + i)

// Show last year through five years ahead, plus any supported year being viewed.
const getSelectableYears = (currentYear, selectedYear) =>
  ALLOWED_YEARS.filter(
    (year) => year === selectedYear || (year >= currentYear - 1 && year <= currentYear + 5),
  )

module.exports = {
  ALLOWED_YEARS,
  getSelectableYears,
  PROVINCE_IDS: ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'],
}
