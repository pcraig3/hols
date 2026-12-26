ALLOWED_YEARS = [
  2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028,
  2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036, 2037, 2038,
]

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
