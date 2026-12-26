const path = require('path')

const express = require('express')
const OpenApiValidator = require('express-openapi-validator')
const createError = require('http-errors')

const apiRouter = express.Router()
const v1Router = express.Router()

const { getHolidaysWithProvinces, getProvincesWithHolidays } = require('../queries')
const { array2Obj, dbmw, getRequestYear } = require('../utils')
const renderApiPage = require('./api-page')

// Import the express-openapi-validator library
const spec = path.join(__dirname, '../../reference/Canada-Holidays-API.v1.yaml')

// Serve the OpenAPI spec
v1Router.use('/spec', express.static(spec))

v1Router.use(
  OpenApiValidator.middleware({
    apiSpec: spec,
    validateRequests: true, // (default)
    validateResponses: true, // false by default
  }),
)

// 5. Define routes using Express
const getAllProvinces = (req, res, next) => {
  const query = (db, options) => {
    const provinces = getProvincesWithHolidays(db, options)

    if (getRequestYear(req) !== undefined || provinces.every((p) => p.nextHoliday)) {
      return provinces
    }

    // Keep the national year's holiday lists, even if a province has already rolled over.
    const nextYear = array2Obj(getProvincesWithHolidays(db, { ...options, year: options.year + 1 }))

    for (const province of provinces) {
      province.nextHoliday ??= nextYear[province.id].nextHoliday
    }

    return provinces
  }

  return dbmw(query)(req, res, next)
}

v1Router.get('/provinces', getAllProvinces, (req, res) => {
  return res.send({ provinces: res.locals.rows })
})

v1Router.get('/provinces/:provinceId', dbmw(getProvincesWithHolidays), (req, res) => {
  return res.send({ province: res.locals.rows[0] })
})

v1Router.get('/holidays', dbmw(getHolidaysWithProvinces), (req, res) => {
  return res.send({ holidays: res.locals.rows })
})

v1Router.get('/holidays/:holidayId', dbmw(getHolidaysWithProvinces), (req, res) => {
  // optional holidays are not returned by default, so redirect to the "optional=true" param
  if (!res.locals.rows.length && !req.query.optional) {
    return res.redirect(301, `/api/v1/holidays/${req.params.holidayId}?optional=true`)
  }

  return res.send({ holiday: res.locals.rows[0] })
})

v1Router.get('/', (_req, res) => {
  const baseUrl =
    process.env.NODE_ENV === 'production' ? 'https://canada-holidays.ca' : 'http://localhost:3000'

  return res.send({
    message:
      'Hello / Bonjour! Welcome to the Canada Holidays API / Bienvenue dans l’API canadienne des jours fériés',
    _links: {
      self: {
        href: `${baseUrl}/api/v1/`,
      },
      holidays: {
        href: `${baseUrl}/api/v1/holidays`,
      },
      provinces: {
        href: `${baseUrl}/api/v1/provinces`,
      },
      spec: {
        href: `${baseUrl}/api/v1/spec`,
      },
    },
  })
})

apiRouter.get('/', renderApiPage('en'))

apiRouter.use('/v1', v1Router)

apiRouter.get('/*splat', (req, res) => {
  res.status(404)
  throw new createError(404, `Error: Could not find route “${req.path}”`)
})

apiRouter.use(function (err, req, res, next) {
  const status = err.status || res.statusCode
  return res.status(status).send({
    error: {
      status,
      message: err.toString() || err.message,
      timestamp: new Date(Date.now()).toISOString(),
    },
  })
})

module.exports = apiRouter
