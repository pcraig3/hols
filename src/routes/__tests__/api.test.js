const DB = require('@beenotung/better-sqlite3-helper')
const cheerio = require('cheerio')
const request = require('supertest')

const DBconfig = require('../../config/better-sqlite3-helper.config')
const { ALLOWED_YEARS, PROVINCE_IDS } = require('../../config/vars.config')
const { getCurrentHolidayYear } = require('../../dates')
const yearEndCases = require('../../fixtures/year-end')
const app = require('../../server.js')

// The first call creates the global instance with your settings
DB(DBconfig)

describe('Test /api responses', () => {
  const currentYear = getCurrentHolidayYear()

  const expectHolidayKeys = (withProvinces = true) => {
    const provinces = { provinces: expect.any(Array) }

    return Object.assign(
      {},
      {
        id: expect.any(Number),
        observedDate: expect.any(String),
        nameEn: expect.any(String),
        nameFr: expect.any(String),
        federal: expect.any(Number),
        date: expect.any(String),
      },
      withProvinces ? provinces : {},
    )
  }

  describe('Verify CORS headers', () => {
    test.each([
      ['/api/v1/holidays', 200],
      ['/api/fake', 404],
    ])('"%s" should return a CORS header', async (url, status) => {
      const response = await request(app).get(url)
      expect(response.statusCode).toBe(status)
      expect(response.headers['access-control-allow-origin']).toEqual('*')
    })
  })

  describe('Test /api/spec response', () => {
    test('it should return 200', async () => {
      const response = await request(app).get('/api/v1/spec')
      expect(response.statusCode).toBe(200)
      expect(response.headers['content-type']).toEqual('text/yaml; charset=utf-8')
      expect(response.text).toMatch(/openapi: 3.0.0/)
    })
  })

  describe('Test /api response', () => {
    test.each([
      [
        '/api',
        'en',
        'Canada Holidays API',
        'Canada Holidays API — Canada Holidays',
        'A free JSON API for Canada’s statutory holidays. Return all holidays or filter by a specific region.',
        '/api',
      ],
      [
        '/en/api',
        'en',
        'Canada Holidays API',
        'Canada Holidays API — Canada Holidays',
        'A free JSON API for Canada’s statutory holidays. Return all holidays or filter by a specific region.',
        '/api',
      ],
      [
        '/fr/api',
        'fr',
        'API de Canada Holidays',
        'API de Canada Holidays — Canada Holidays',
        'Une API JSON gratuite sur les jours fériés au Canada. Consultez tous les jours fériés ou filtrez-les par région.',
        '/fr/api',
      ],
    ])(
      'renders localized API documentation at %s',
      async (path, locale, heading, title, description, canonical) => {
        const response = await request(app).get(path)
        const $ = cheerio.load(response.text)
        const origin = 'https://canada-holidays.ca'

        expect(response.statusCode).toBe(200)
        expect($('html').attr('lang')).toBe(locale)
        expect($('h1').text()).toBe(heading)
        expect($('title').text()).toBe(title)

        expect($('meta[name="description"]').attr('content')).toBe(description)
        expect($('meta[property="og:title"]').attr('content')).toBe(title)
        expect($('meta[property="og:url"]').attr('content')).toBe(`${origin}${canonical}`)

        expect($('link[rel="canonical"]').attr('href')).toBe(`${origin}${canonical}`)

        expect($('link[hreflang="en-CA"]').attr('href')).toBe(`${origin}/api`)
        expect($('link[hreflang="fr-CA"]').attr('href')).toBe(`${origin}/fr/api`)
        expect($('link[hreflang="x-default"]').attr('href')).toBe(`${origin}/api`)
      },
    )

    test('does not use the request Host header to generate API links', async () => {
      const response = await request(app).get('/api/v1/').set('Host', 'attacker.example')

      expect(response.statusCode).toBe(200)

      expect(response.body._links).toEqual({
        self: {
          href: 'http://localhost:3000/api/v1/',
        },
        holidays: {
          href: 'http://localhost:3000/api/v1/holidays',
        },
        provinces: {
          href: 'http://localhost:3000/api/v1/provinces',
        },
        spec: {
          href: 'http://localhost:3000/api/v1/spec',
        },
      })
    })
  })

  test.each([
    '/fr/api/v1/',
    '/fr/api/v1/holidays',
    '/fr/api/v1/provinces',
    '/fr/api/v1/spec',
    '/en/api/v1/holidays',
  ])('does not expose a localized JSON API at %s', async (path) => {
    const response = await request(app).get(path)

    expect(response.statusCode).toBe(404)
  })

  test('for /api/v1/* not found path a 404 status', async () => {
    const response = await request(app).get('/api/v1/dinosaur')
    expect(response.statusCode).toBe(404)

    let { error } = JSON.parse(response.text)
    expect(error).toMatchObject({
      message: 'Not Found: not found',
      status: response.statusCode,
      timestamp: expect.any(String),
    })
  })

  test('for /api/v1/ path it should return a message ', async () => {
    const response = await request(app).get('/api/v1/')
    expect(response.statusCode).toBe(200)

    let json = JSON.parse(response.text)
    expect(json.message).toMatch(/Hello \/ Bonjour!/)
    expect(Object.keys(json._links)).toEqual(['self', 'holidays', 'provinces', 'spec'])
  })

  describe('API year defaults', () => {
    const mockDate = (day) => {
      jest.spyOn(Date, 'now').mockReturnValue(Date.parse(`${day}T17:00:00Z`))
    }

    afterEach(() => {
      jest.restoreAllMocks()
    })

    test.each(yearEndCases)('uses each province’s holiday year on %s', async (day, canada, bc) => {
      mockDate(day)
      const expected = { ON: canada, BC: bc, NL: canada }

      for (const [id, holiday] of Object.entries(expected)) {
        const { body } = await request(app).get(`/api/v1/provinces/${id}`).expect(200)
        const year = holiday.date.slice(0, 4)

        expect(body.province.holidays[0].date).toBe(`${year}-01-01`)
        expect(body.province.nextHoliday).toMatchObject(holiday)
      }
    })

    test.each([
      ['', ['NL', 'ON']],
      ['?optional=false', ['NL', 'ON']],
      ['?optional=true', ['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'ON']],
    ])(
      'keeps 2026 holidays and fills in nextHoliday for /provinces%s',
      async (query, boxingDayIds) => {
        mockDate('2026-12-27')
        const { body } = await request(app).get(`/api/v1/provinces${query}`).expect(200)

        expect(body.provinces.map((p) => p.id).sort()).toEqual([...PROVINCE_IDS].sort())

        for (const province of body.provinces) {
          expect(province.holidays.length).toBeGreaterThan(0)
          for (const holiday of province.holidays) {
            expect(holiday.date).toMatch(/^2026-/)
          }

          const expected = boxingDayIds.includes(province.id)
            ? { nameEn: 'Boxing Day', date: '2026-12-26', observedDate: '2026-12-28' }
            : { nameEn: 'New Year’s Day', date: '2027-01-01', observedDate: '2027-01-01' }

          expect(province.nextHoliday).toMatchObject(expected)
        }
      },
    )

    test('sets the Boxing Day optional flag per province', async () => {
      mockDate('2026-12-27')
      const { body } = await request(app)
        .get('/api/v1/provinces?year=2026&optional=true')
        .expect(200)

      for (const id of ['AB', 'BC', 'MB', 'NB', 'NS', 'NL', 'ON']) {
        const province = body.provinces.find((p) => p.id === id)
        const boxingDay = province.holidays.find((h) => h.nameEn === 'Boxing Day')
        const optional = ['NL', 'ON'].includes(id) ? undefined : 1

        expect(boxingDay.optional).toBe(optional)
        expect(province.nextHoliday).toEqual(boxingDay)
      }
    })

    test('an explicit year overrides the BC default', async () => {
      mockDate('2026-12-27')
      const { body } = await request(app).get('/api/v1/provinces/BC?year=2026').expect(200)

      expect(body.province.holidays[0].date).toBe('2026-01-01')
      expect(body.province).not.toHaveProperty('nextHoliday')
    })

    test.each(yearEndCases)('uses the national holiday year on %s', async (day, canada, bc) => {
      mockDate(day)
      const year = canada.date.slice(0, 4)
      const holidays = await request(app).get('/api/v1/holidays').expect(200)
      const newYear = await request(app).get('/api/v1/holidays/1').expect(200)
      const provinces = await request(app).get('/api/v1/provinces').expect(200)

      expect(holidays.body.holidays[0].date).toBe(`${year}-01-01`)
      expect(newYear.body.holiday.date).toBe(`${year}-01-01`)
      expect(provinces.body.provinces).toHaveLength(PROVINCE_IDS.length)

      // All lists use Canada's year. Only nextHoliday can look ahead to the next year.
      for (const province of provinces.body.provinces) {
        const expected = ['ON', 'NL'].includes(province.id) ? canada : bc
        expect(province.holidays[0].date).toBe(`${year}-01-01`)
        expect(province.nextHoliday).toMatchObject(expected)
      }
    })
  })

  describe('for /api/v1/provinces path', () => {
    afterEach(() => {
      jest.restoreAllMocks()
    })

    test.each([
      ['2026-12-25', 'Christmas Day', PROVINCE_IDS],
      ['2026-12-27', 'Boxing Day', ['NL', 'ON']],
      ['2026-12-29', undefined, []],
    ])('returns nextHoliday only where one remains in 2026 on %s', async (today, nameEn, ids) => {
      jest.spyOn(Date, 'now').mockReturnValue(Date.parse(`${today}T17:00:00Z`))
      const response = await request(app).get('/api/v1/provinces?year=2026')
      expect(response.statusCode).toBe(200)

      const { provinces } = response.body
      expect(provinces.map((p) => p.id).sort()).toEqual([...PROVINCE_IDS].sort())
      for (const province of provinces) {
        if (ids.includes(province.id)) {
          expect(province.nextHoliday).toMatchObject({ ...expectHolidayKeys(false), nameEn })
        } else {
          expect(province).not.toHaveProperty('nextHoliday')
        }
      }
    })

    test('it should return the right number of holidays per province', async () => {
      const provinceHolidayLength = {
        AB: 9,
        BC: 11,
        MB: 9,
        NB: 8,
        NL: 12,
        NS: 6,
        NT: 11,
        NU: 10,
        ON: 9,
        PE: 8,
        QC: 8,
        SK: 10,
        YT: 11,
      }

      const response = await request(app).get('/api/v1/provinces')
      expect(response.statusCode).toBe(200)

      let { provinces } = JSON.parse(response.text)
      expect(provinces.length).toBe(Object.keys(provinceHolidayLength).length)

      for (const province of provinces) {
        expect(province).toMatchObject({
          id: expect.any(String),
          nameEn: expect.any(String),
          nameFr: expect.any(String),
          sourceLink: expect.any(String),
          sourceEn: expect.any(String),
          holidays: expect.any(Array),
        })
        expect(`${province.id} ${province.holidays.length}`).toEqual(
          `${province.id} ${provinceHolidayLength[province.id]}`,
        )
      }
    })
  })

  describe('for /api/v1/provinces/:provinceId path', () => {
    test('it should return a province for a good ID: "NB"', async () => {
      const response = await request(app).get('/api/v1/provinces/NB')
      expect(response.statusCode).toBe(200)

      let { province } = JSON.parse(response.text)

      expect(province).toMatchObject({
        id: 'NB',
        nameEn: 'New Brunswick',
        nameFr: 'Nouveau-Brunswick',
        holidays: expect.any(Array),
      })

      const today = new Date(Date.now()).toISOString().slice(0, 10)
      expect(province.nextHoliday).toEqual(province.holidays.find((h) => h.observedDate >= today))
    })

    const badIDs = ['nb', 'Nb', 'FAKE']
    badIDs.map((id) => {
      test(`it should return an error message for a bad ID: ${id}`, async () => {
        const response = await request(app).get(`/api/v1/provinces/${id}`)
        expect(response.statusCode).toBe(400)

        let { error } = JSON.parse(response.text)

        expect(error).toMatchObject({
          message:
            'Bad Request: request/params/provinceId must be equal to one of the allowed values: AB, BC, MB, NB, NL, NS, NT, NU, ON, PE, QC, SK, YT',
          status: response.statusCode,
          timestamp: expect.any(String),
        })
      })
    })

    describe('with optional holidays', () => {
      const optionalProvinces = [
        {
          province: 'AB',
          statTotal: 9,
          optionalTotal: 13,
        },
        {
          province: 'BC',
          statTotal: 11,
          optionalTotal: 13,
        },
        {
          province: 'MB',
          statTotal: 9,
          optionalTotal: 13,
        },
        {
          province: 'NB',
          statTotal: 8,
          optionalTotal: 12,
        },
        {
          province: 'NS',
          statTotal: 6,
          optionalTotal: 9,
        },
        {
          province: 'NU',
          statTotal: 10,
          optionalTotal: 11,
        },
        {
          province: 'ON',
          statTotal: 9,
          optionalTotal: 12,
        },
        {
          province: 'QC',
          statTotal: 8,
          optionalTotal: 9,
        },
      ]

      optionalProvinces.map((op) => {
        test(`it should NOT return optional holidays with ?optional=false for a good ID: ${op.province}`, async () => {
          const response = await request(app).get(`/api/v1/provinces/${op.province}?optional=false`)
          expect(response.statusCode).toBe(200)

          let { province } = JSON.parse(response.text)
          expect(province.holidays.length).toBe(op.statTotal)
        })

        test(`it should return optional holidays with ?optional=true for a good ID: ${op.province}`, async () => {
          const response = await request(app).get(`/api/v1/provinces/${op.province}?optional=true`)
          expect(response.statusCode).toBe(200)

          let { province } = JSON.parse(response.text)
          expect(province.holidays.length).toBe(op.optionalTotal)
        })
      })
    })
  })

  describe('for /api/v1/holidays path', () => {
    test('keeps Alberta optional for Boxing Day but not Christmas Day', async () => {
      const { body } = await request(app)
        .get('/api/v1/holidays?year=2026&optional=true')
        .expect(200)
      const christmas = body.holidays.find((h) => h.nameEn === 'Christmas Day')
      const boxingDay = body.holidays.find((h) => h.nameEn === 'Boxing Day')

      expect(christmas.provinces.find((p) => p.id === 'AB')).not.toHaveProperty('optional')
      expect(boxingDay.provinces.find((p) => p.id === 'AB').optional).toBe(1)
    })

    test('it should return all holidays', async () => {
      const response = await request(app).get('/api/v1/holidays')
      expect(response.statusCode).toBe(200)

      let { holidays } = JSON.parse(response.text)

      holidays.map((holiday) => {
        expect(holiday).toEqual(expect.objectContaining(expectHolidayKeys()))
      })
    })

    describe('with ?federal=', () => {
      const yesFederal = ['1', 'true']
      yesFederal.map((val) => {
        test(`it should return ONLY federal holidays for “?federal=${val}”`, async () => {
          const response = await request(app).get(`/api/v1/holidays?federal=${val}`)
          expect(response.statusCode).toBe(200)

          let { holidays } = JSON.parse(response.text)

          holidays.map((holiday) => {
            expect(holiday).toEqual(expect.objectContaining(expectHolidayKeys()))
            expect(holiday.federal).toBe(1)
          })
        })
      })

      const noFederal = ['0', 'false']
      noFederal.map((val) => {
        test(`it should return NO federal holidays for “?federal=${val}”`, async () => {
          const response = await request(app).get(`/api/v1/holidays?federal=${val}`)
          expect(response.statusCode).toBe(200)

          let { holidays } = JSON.parse(response.text)

          holidays.map((holiday) => {
            expect(holiday).toEqual(expect.objectContaining(expectHolidayKeys()))
            expect(holiday.federal).toBe(0)
          })
        })
      })
    })

    describe('with ?optional=', () => {
      const yesOptional = ['1', 'true']
      yesOptional.map((val) => {
        test(`it should return Terry Fox Day and Heritage Day for “?optional=${val}”`, async () => {
          const response = await request(app).get(`/api/v1/holidays?year=2026&optional=${val}`)
          expect(response.statusCode).toBe(200)

          let { holidays } = JSON.parse(response.text)

          // Heritage Day
          // Note: there are 2 Heritage Days, but the nameFr of the NS one is "Fête du Patrimoine"
          const heritageDay = holidays.find(
            (h) => h.nameEn === 'Heritage Day' && h.nameFr === 'Jour d’Héritage',
          )
          expect(heritageDay.id).toBe(24)
          expect(heritageDay).toMatchObject({
            id: 24,
            date: '2026-08-03',
            nameEn: 'Heritage Day',
            nameFr: 'Jour d’Héritage',
            federal: 0,
            observedDate: '2026-08-03',
            provinces: expect.any(Array),
          })

          expect(heritageDay.provinces.length).toBe(1)
          expect(heritageDay.provinces[0].nameEn).toBe('Alberta')
          expect(heritageDay.provinces[0].optional).toBe(1)

          // Terry Fox Day
          // Note: There is only 1 Terry Fox Day, so all good
          const terryFoxDay = holidays.find(
            (h) => h.nameEn === 'Terry Fox Day' && h.nameFr === 'Journée Terry Fox',
          )
          expect(terryFoxDay.id).toBe(25)
          expect(terryFoxDay).toMatchObject({
            id: 25,
            date: '2026-08-03',
            nameEn: 'Terry Fox Day',
            nameFr: 'Journée Terry Fox',
            federal: 0,
            observedDate: '2026-08-03',
            provinces: expect.any(Array),
          })

          expect(terryFoxDay.provinces.length).toBe(1)
          expect(terryFoxDay.provinces[0].nameEn).toBe('Manitoba')
          expect(terryFoxDay.provinces[0].optional).toBe(1)
        })
      })

      const noOptional = ['0', 'false']
      noOptional.map((val) => {
        test(`it should NOT return Terry Fox Day and Heritage Day for “?optional=${val}”`, async () => {
          const response = await request(app).get(`/api/v1/holidays?optional=${val}`)
          expect(response.statusCode).toBe(200)

          let { holidays } = JSON.parse(response.text)

          // Heritage Day is no longer here
          const heritageDay = holidays.find((h) => h.id === 24)
          expect(heritageDay).not.toBeDefined()

          // Terry Fox Day is no longer here
          const terryFoxDay = holidays.find((h) => h.id === 25)
          expect(terryFoxDay).not.toBeDefined()
        })
      })
    })

    describe('with ?year=', () => {
      const firstYear = ALLOWED_YEARS[0]
      const lastYear = ALLOWED_YEARS.at(-1)

      test.each(ALLOWED_YEARS)('returns holidays for %i', async (year) => {
        const { body } = await request(app).get(`/api/v1/holidays?year=${year}`).expect(200)

        expect(body.holidays.length).toBeGreaterThan(0)

        for (const holiday of body.holidays) {
          expect(holiday.date.slice(0, 4)).toBe(String(year))
          expect(holiday.observedDate.slice(0, 4)).toBe(String(year))
        }
      })

      test.each([
        [firstYear - 1, `>= ${firstYear}`],
        [lastYear + 1, `<= ${lastYear}`],
        ['1', `>= ${firstYear}`],
        ...[null, undefined, false, 'orange', 'christmas'].map((value) => [value, 'integer']),
      ])('rejects year=%s', async (year, reason) => {
        const { body } = await request(app).get(`/api/v1/holidays?year=${year}`).expect(400)

        expect(body.error.message).toContain(`Bad Request: request/query/year must be ${reason}`)
      })
    })
  })

  describe('Bilingual source metadata', () => {
    test('Quebec returns English and French sources', async () => {
      const response = await request(app).get('/api/v1/provinces/QC')
      expect(response.statusCode).toBe(200)

      const { province } = response.body

      expect(province.sourceEn).toBe('Statutory holidays in Quebec')
      expect(province.sourceFr).toBe('Jours fériés au Québec')
      expect(province.sourceLink).toBe(province.sourceLinkEn)
      expect(province.sourceLinkEn).toContain('/en/')
      expect(province.sourceLinkFr).toContain('/fr/')
    })

    test('English-only provinces omit French fields', async () => {
      const response = await request(app).get('/api/v1/provinces/AB')
      expect(response.statusCode).toBe(200)

      const { province } = response.body

      expect(province.sourceEn).toBe('General holidays in Alberta')
      expect(province.sourceLink).toBe(province.sourceLinkEn)
      expect(province).not.toHaveProperty('sourceFr')
      expect(province).not.toHaveProperty('sourceLinkFr')
    })

    test('Nested provinces include bilingual source metadata', async () => {
      const response = await request(app).get('/api/v1/holidays/1')
      expect(response.statusCode).toBe(200)

      const qc = response.body.holiday.provinces.find((province) => province.id === 'QC')

      expect(qc.sourceFr).toBe('Jours fériés au Québec')
      expect(qc.sourceLink).toBe(qc.sourceLinkEn)
      expect(qc.sourceLinkFr).toBeDefined()
    })

    test('Federal holiday responses retain their existing structure', async () => {
      const response = await request(app).get('/api/v1/holidays?federal=true')
      expect(response.statusCode).toBe(200)

      expect(Object.keys(response.body)).toEqual(['holidays'])
      expect(response.body.holidays.length).toBeGreaterThan(0)
      expect(response.body.holidays[0]).not.toHaveProperty('sourceEn')
      expect(response.body.holidays[0]).not.toHaveProperty('sourceLink')
    })
  })

  describe('with firstOccurence ?years=', () => {
    let validYears = [2021, 2022]
    validYears.map((year) => {
      test(`it should return Truth and Reconciliation Day for ${year}`, async () => {
        const response = await request(app).get(`/api/v1/holidays?year=${year}`)
        expect(response.statusCode).toBe(200)

        let { holidays } = JSON.parse(response.text)

        const h = holidays.find(
          (holiday) => holiday.nameEn === 'National Day for Truth and Reconciliation',
        )
        expect(h.nameEn).toMatch('National Day for Truth and Reconciliation')
      })
    })

    let invalidYears = [2020, 2019]
    invalidYears.map((year) => {
      test(`it should NOT return Truth and Reconciliation Day for ${year}`, async () => {
        const response = await request(app).get(`/api/v1/holidays?year=${year}`)
        expect(response.statusCode).toBe(200)

        let { holidays } = JSON.parse(response.text)

        const h = holidays.find(
          (holiday) => holiday.nameEn === 'National Day for Truth and Reconciliation',
        )
        expect(h).toBeUndefined()
      })
    })
  })

  describe('with lastOccurence ?years=', () => {
    let validYears = [2022]
    validYears.map((year) => {
      test(`it should return Day of Mourning for ${year}`, async () => {
        const response = await request(app).get(`/api/v1/holidays?year=${year}`)
        expect(response.statusCode).toBe(200)

        let { holidays } = JSON.parse(response.text)

        const h = holidays.find(
          (holiday) => holiday.nameEn === 'Day of Mourning for Queen Elizabeth II',
        )
        expect(h.nameEn).toMatch('Day of Mourning for Queen Elizabeth II')
      })
    })

    let invalidYears = [2021, 2023]
    invalidYears.map((year) => {
      test(`it should NOT return Truth and Reconciliation Day for ${year}`, async () => {
        const response = await request(app).get(`/api/v1/holidays?year=${year}`)
        expect(response.statusCode).toBe(200)

        let { holidays } = JSON.parse(response.text)

        const h = holidays.find(
          (holiday) => holiday.nameEn === 'Day of Mourning for Queen Elizabeth II',
        )
        expect(h).toBeUndefined()
      })
    })
  })

  describe('for /api/v1/holidays/:holidayId path', () => {
    test('it should return a holiday for a good ID: 35', async () => {
      const response = await request(app).get('/api/v1/holidays/35?year=2026')
      expect(response.statusCode).toBe(200)

      let { holiday } = JSON.parse(response.text)

      expect(holiday).toMatchObject({
        id: 35,
        date: '2026-12-26',
        nameEn: 'Boxing Day',
        nameFr: 'Lendemain de Noël',
        federal: 1,
        observedDate: '2026-12-28',
        provinces: expect.any(Array),
      })
    })

    test('it should return an empty object for an optional holiday: 2', async () => {
      const response = await request(app).get('/api/v1/holidays/2')
      expect(response.statusCode).toBe(200)

      let responseJSON = JSON.parse(response.text)
      expect(responseJSON).toEqual({})
    })

    test('it should a holiday object for an optional holiday: 2 when ?optional=true', async () => {
      const response = await request(app).get('/api/v1/holidays/2?year=2026&optional=true')
      expect(response.statusCode).toBe(200)

      let { holiday } = JSON.parse(response.text)

      expect(holiday).toMatchObject({
        id: 2,
        date: '2026-01-02',
        nameEn: 'Day after New Year’s',
        nameFr: 'Lendemain du Jour de l’An',
        federal: 0,
        observedDate: '2026-01-02',
        provinces: expect.any(Array),
      })
    })

    describe('with optional provinces', () => {
      test('it should NOT return optional provinces for a good ID: 35', async () => {
        const response = await request(app).get('/api/v1/holidays/35?optional=false')
        expect(response.statusCode).toBe(200)

        let { holiday } = JSON.parse(response.text)
        expect(holiday.provinces.length).toBe(2)
      })

      test('it should return optional provinces for a good ID: 35', async () => {
        const response = await request(app).get('/api/v1/holidays/35?optional=true')
        expect(response.statusCode).toBe(200)

        let { holiday } = JSON.parse(response.text)
        expect(holiday.provinces.length).toBe(7)
      })
    })

    test('it should return an error message for a bad ID', async () => {
      const response = await request(app).get('/api/v1/holidays/1000')
      expect(response.statusCode).toBe(400)

      let { error } = JSON.parse(response.text)

      expect(error).toMatchObject({
        message: 'Bad Request: request/params/holidayId must be <= 35',
        status: response.statusCode,
        timestamp: expect.any(String),
      })
    })

    describe('with ?years=', () => {
      const representativeYears = [
        ...new Set([ALLOWED_YEARS[0], currentYear, ALLOWED_YEARS[ALLOWED_YEARS.length - 1]]),
      ]
      representativeYears.map((year) => {
        test(`${year} it should a holiday with the right dateString`, async () => {
          const response = await request(app).get(`/api/v1/holidays/16?year=${year}`)
          expect(response.statusCode).toBe(200)

          let { holiday } = JSON.parse(response.text)

          expect(holiday.observedDate.slice(0, 4)).toEqual(`${year}`)
        })
      })
    })
  })
})
