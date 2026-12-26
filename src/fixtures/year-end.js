const holiday = (nameEn, date, observedDate = date) => ({ nameEn, date, observedDate })

const boxing2025 = holiday('Boxing Day', '2025-12-26')
const newYear2026 = holiday('New Year’s Day', '2026-01-01')
const christmas2026 = holiday('Christmas Day', '2026-12-25')
const boxing2026 = holiday('Boxing Day', '2026-12-26', '2026-12-28')
const newYear2027 = holiday('New Year’s Day', '2027-01-01')
const christmas2027 = holiday('Christmas Day', '2027-12-25', '2027-12-27')
const boxing2027 = holiday('Boxing Day', '2027-12-26', '2027-12-28')
const newYear2028 = holiday('New Year’s Day', '2028-01-01', '2028-01-03')

// Each row gives the date, the next holiday for Canada/ON/NL/federal, and the next for BC.
module.exports = [
  // Friday Boxing Day
  ['2025-12-26', boxing2025, newYear2026],
  ['2025-12-27', newYear2026, newYear2026],

  // Saturday Boxing Day is observed on Monday, December 28
  ['2026-12-25', christmas2026, christmas2026],
  ['2026-12-26', boxing2026, newYear2027],
  ['2026-12-27', boxing2026, newYear2027],
  ['2026-12-28', boxing2026, newYear2027],
  ['2026-12-29', newYear2027, newYear2027],
  ['2026-12-30', newYear2027, newYear2027],
  ['2026-12-31', newYear2027, newYear2027],
  ['2027-01-01', newYear2027, newYear2027],

  // Christmas is observed on Monday and Boxing Day on Tuesday
  ['2027-12-26', christmas2027, christmas2027],
  ['2027-12-27', christmas2027, christmas2027],
  ['2027-12-28', boxing2027, newYear2028],
  ['2027-12-29', newYear2028, newYear2028],
]
