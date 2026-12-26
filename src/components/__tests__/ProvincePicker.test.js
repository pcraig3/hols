const cheerio = require('cheerio')
const render = require('preact-render-to-string')

const { html } = require('../../utils')
const ProvincePicker = require('../ProvincePicker.js')

const renderProvincePicker = ({ provinceId, federal, year, locale } = {}) => {
  return cheerio.load(
    render(html` <${ProvincePicker} ...${{ provinceId, federal, year, locale }}//> `),
  )
}

describe('<ProvincePicker>', () => {
  test('renders properly', () => {
    const $ = renderProvincePicker()

    expect($('label').text()).toEqual('View by regionView by year')
    expect($('select').length).toBe(2)

    expect($('#region-select option').length).toBe(16)
    expect($('#region-select option').text()).toEqual(
      'NationwideFederal──────────AlbertaBritish ColumbiaManitobaNew BrunswickNewfoundland and LabradorNova ScotiaNorthwest TerritoriesNunavutOntarioPrince Edward IslandQuebecSaskatchewanYukon',
    )
  })

  describe('province select', () => {
    test('renders selected region as "Nationwide" be default', () => {
      const $ = renderProvincePicker()
      expect($('select').eq(0).find('option[selected]').text()).toEqual('Nationwide')
    })

    test('renders selected region with matching provinceId', () => {
      const $ = renderProvincePicker({ provinceId: 'AB' })
      expect($('select').eq(0).find('option[selected]').text()).toEqual('Alberta')
    })

    test('renders no selected region with bad provinceId', () => {
      const $ = renderProvincePicker({ provinceId: 'HAWAII' })
      expect($('select').eq(0).find('option[selected]').length).toBe(0)
    })

    test('renders selected region as "Federal" if "federal" is true', () => {
      const $ = renderProvincePicker({ federal: true })
      expect($('select').eq(0).find('option[selected]').text()).toEqual('Federal')
    })

    test('renders province region if a provinceId AND a federal option are passed in', () => {
      const $ = renderProvincePicker({ provinceId: 'PE', federal: true })
      expect($('select').eq(0).find('option[selected]').text()).toEqual('Prince Edward Island')
    })

    test('renders no selected region by default if a BAD provinceId AND a federal option are passed in', () => {
      const $ = renderProvincePicker({ provinceId: 'TEXAS', federal: true })
      expect($('select').eq(0).find('option[selected]').length).toBe(0)
    })
  })

  describe('year select', () => {
    beforeEach(() => {
      jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-27T17:00:00Z'))
    })

    afterEach(() => jest.restoreAllMocks())

    // People want future holidays, not past holidays.
    test.each([
      [{}, 2026],
      [{ federal: true }, 2026],
      [{ provinceId: 'ON' }, 2026],
      [{ provinceId: 'NL' }, 2026],
      [{ provinceId: 'BC' }, 2027],
    ])('uses the holiday year for %j', (props, year) => {
      const $ = renderProvincePicker(props)

      const years = $('#year-select option')
        .map((_, el) => Number($(el).val()))
        .get()

      expect($('#year-select option[selected]').text()).toBe(String(year))

      expect(years).toEqual([year - 1, year, year + 1, year + 2, year + 3, year + 4, year + 5])
    })

    // A direct link can be outside the usual seven years.
    test.each([2013, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2038])(
      'keeps %i selected when passed in',
      (year) => {
        const $ = renderProvincePicker({ year })

        expect($('#year-select option[selected]').text()).toBe(String(year))
      },
    )

    test('renders no selected year when a bad year is passed', () => {
      const $ = renderProvincePicker({ year: '1999' })

      expect($('#year-select option[selected]').length).toBe(0)
    })
  })

  test('renders French labels and province names', () => {
    const $ = renderProvincePicker({
      provinceId: 'QC',
      locale: 'fr',
    })

    expect($('label').text()).toBe('Afficher par régionAfficher par année')

    expect($('#region-select option[selected]').text()).toBe('Québec')

    expect($('#region-select').text()).toContain('Colombie-Britannique')

    expect($('#region-select').text()).toContain('Île-du-Prince-Édouard')

    expect($('#region-select__button').text()).toContain('Afficher')
  })

  test.each([
    ['en', '/provinces'],
    ['fr', '/fr/provinces'],
  ])('posts the %s picker to the correct endpoint', (locale, action) => {
    const $ = renderProvincePicker({ locale })

    expect($('form').attr('action')).toBe(action)
    expect($('form').attr('method')).toBe('post')
  })
})
