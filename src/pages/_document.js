const { renderStylesToString } = require('@emotion/server')
const { partytownSnippet } = require('@qwik.dev/partytown/integration')
const render = require('preact-render-to-string')
const { escape } = require('validator')

const { fontStyles, ga4, ga4Id, printStyles } = require('../headStyles')
const { theme, visuallyHidden } = require('../styles')
const { getOgImagePath, html, metaIfSHA } = require('../utils')
const { breadcrumb, speakable } = require('../utils/richSnippets')

const stringifyJSONLD = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

const document = ({
  title,
  content,
  docProps: {
    id,
    meta,
    region,
    federal = false,
    richSnippets,
    error,
    ignore,
    locale = 'en',
    canonicalPath,
    alternatePaths,
  },
}) => {
  const canonical = error ? undefined : canonicalPath
  const ogImagePath = getOgImagePath({ id, federal })

  return `
    <!DOCTYPE html>
    <html lang="${escape(locale)}" id="html">
      <head>
        ${metaIfSHA() || ''}
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="${escape(meta || 'Upcoming statutory holidays in Canada')}">

        ${ignore ? '<meta name="robots" content="noindex"/>' : ''}

        ${canonical
          ? `<link rel="canonical" href="https://canada-holidays.ca${escape(canonical)}" />`
          : ''
        }

        ${alternatePaths
          ? Object.entries(alternatePaths)
              .map(
                ([lang, url]) =>
                  `<link rel="alternate" hreflang="${escape(lang)}" href="https://canada-holidays.ca${escape(url)}" />`,
              )
              .join('\n        ')
          : ''
        }

        <!-- open graph tags -->
        <meta property="og:type" content="website" />
        ${canonical
          ? `<meta property="og:url" content="https://canada-holidays.ca${escape(canonical)}" />`
          : ''
        }
        <meta property="og:title" content="${escape(title)}" />
        <meta property="og:description" content="${escape(meta ? `${meta.split('.')[0]}.` : 'Upcoming statutory holidays in Canada')}" />

        <meta property="og:image" content="https://canada-holidays.ca${escape(ogImagePath)}" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="628" />

        <!-- twitter card tags additive with the og: tags -->
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:creator" content="@pcraig3" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://canada-holidays.ca${escape(ogImagePath)}" />

        <title>${escape(title)}</title>

        <!-- preload fonts -->
        <link rel="preload" href="/fonts/gothic-a1-v8-latin-300.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
        <link rel="preload" href="/fonts/gothic-a1-v8-latin-regular.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
        <link rel="preload" href="/fonts/gothic-a1-v8-latin-500.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
        <link rel="preload" href="/fonts/gothic-a1-v8-latin-600.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
        <link rel="preload" href="/fonts/gothic-a1-v8-latin-700.woff2" as="font" type="font/woff2" crossorigin="anonymous" />

        <script>
          partytown = {
            forward: ['dataLayer.push'],
          };
        </script>
        <!-- partytown snippet -->
        <script>
        ${partytownSnippet()}
        </script>

        <link rel="preconnect" href="//googletagmanager.com" crossorigin>

        ${process.env.NODE_ENV === 'production'
      ? `<script type="text/partytown" src="https://www.googletagmanager.com/gtag/js?id=${ga4Id}"></script>
              <script type="text/partytown">${ga4}</script>`
      : ''
    }

        <meta name="application-name" content="${escape(title)}" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Canada Holidays" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#FFFFFF" />

        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
        <link rel="apple-touch-icon" sizes="120x120" href="/apple-touch-icon-120x120.png">
        <link rel="apple-touch-icon" sizes="152x152" href="/apple-touch-icon-152x152.png">

        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
        <link rel="manifest" href="/site.webmanifest">

        <style>${fontStyles}</style>
        <style>
          :root {
            --region-select-width: auto;
          }

          * {
            box-sizing: border-box;
          }

          a:focus {
            outline: 3px solid ${theme.color.focus};
            outline-offset: 5px;
          }

          body {
            margin: 0;
            font-size: 1.05em;
            font-family: 'Gothic A1', sans-serif;
            word-break: break-word;
            line-height: 1.33;
            font-weight: 400;
            color: ${theme.color.grey};
          }

          @media (${theme.mq.md}) {
            body { font-size: 1.2em; }
          }

          @media (${theme.mq.lg}) {
            body {
              font-size: 1.3em;
              font-weight: 300;
            }
          }

          @media (${theme.mq.xxl}) {
            body { font-size: 1.4em; }
          }

          h1 {
            margin: 0;
            font-size: 1.75em;
            font-weight: 600;
          }

          h2, h3, p {
            margin: 0 0 ${theme.space.md} 0;
          }

          .pcraig3 {
            color: ${theme.color.red};
          }

          .visuallyHidden {
            ${visuallyHidden}
          }

          ${printStyles}
        </style>
        ${richSnippets
      ? `<!-- rich snippets 💰✂️ -->
              <script type="application/ld+json">
                [
              ${stringifyJSONLD(breadcrumb({ region, locale, provinceId: id, federal }))}
              ${richSnippets.includes('speakable') ? ',' : ''}
              ${richSnippets.includes('speakable')
                ? stringifyJSONLD(speakable({ region, path: canonical, locale, provinceId: id, federal }))
                : ''
              }
                ]
              </script>`
      : ''
    }

        <!-- google adsense -->
        ${process.env.NODE_ENV === 'production'
      ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3638315231131289" crossorigin="anonymous" onerror="document.documentElement.setAttribute(\'data-ads-blocked\', \'true\')"></script>'
      : ''
    }
      </head>
      <body id="body" class="no-js">
        <script>
          document.body.classList.remove("no-js");
          document.body.classList.add("js");
        </script>
        ${content}
        <script src="/js/min/bundle.min.js?v=${process.env.npm_package_version}" defer></script>
      </body>
    </html>
  `
}

const renderPage = ({ pageComponent, title = '', props, docProps }) => {
  const Page = require(`./${pageComponent}.js`)

  const content = render(html` <${Page} ...${props} alternatePaths=${docProps.alternatePaths} /> `)

  // if title is not explicitly passed in, use the name of the page component
  title = title || pageComponent
  return document({ title, content: renderStylesToString(content), docProps })
}

module.exports = renderPage
