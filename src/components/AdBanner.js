const { css } = require('@emotion/css')

const ads = require('../config/ads.config')
const { getTranslator } = require('../i18n')
const { insideContainer, theme } = require('../styles')
const { html } = require('../utils')

const label = css`
  margin-bottom: ${theme.space.xxs};
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #666;
`

const adContainer = css`
  ${insideContainer};

  box-sizing: border-box;
  width: calc(100% - 30px);
  margin-bottom: ${theme.space.xl};
  padding: ${theme.space.xs};
  padding-top: ${theme.space.xxs};
  border: 2px dotted transparent;
  text-align: center;

  &:has(ins[data-ad-status='filled']),
  &:has(ins[data-ad-status='unfill-optimized']),
  &[data-ad-preview='true'] {
    border-color: ${theme.color.greyLight};
  }

  &:not([data-ad-preview='true']):not(:has(ins[data-ad-status='filled'])):not(:has(ins[data-ad-status='unfill-optimized'])) > .${label} {
    visibility: hidden;
  }

  html[data-ads-blocked='true'] & {
    display: none;
  }

  &:has(ins[data-ad-status='unfilled']) {
    display: none;
  }

  @media print {
    display: none !important;
  }
`

const adUnit = css`
  display: block;
  width: 100%;
  max-width: 320px;
  height: 100px;
  margin: 0 auto;

  @media (min-width: 600px) {
    max-width: 468px;
    height: 60px;
  }

  @media (min-width: 850px) {
    max-width: 728px;
    height: 90px;
  }

  &[data-ad-status='unfilled'] {
    display: none !important;
  }
`

const placeholder = css`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  color: #666;
  font-size: 12px;
`

const AdBanner = ({ position = 'top', locale = 'en' }) => {
  const banner = ads.banners[position]
  const t = getTranslator(locale)
  const isProduction = process.env.NODE_ENV === 'production'

  if (!ads.enabled || !banner?.enabled || !banner.slot) {
    return null
  }

  return html`
    <aside
      class=${adContainer}
      aria-label=${t('components.adBanner.label')}
      data-ad-position=${position}
      data-ad-preview=${isProduction ? 'false' : 'true'}
    >
      <div class=${label}>
        ${t('components.adBanner.label')}
      </div>

      ${isProduction
        ? html`
            <ins
              class=${`adsbygoogle ${adUnit}`}
              style="display:block"
              data-ad-client=${ads.client}
              data-ad-slot=${banner.slot}
            ></ins>
            <script
              dangerouslySetInnerHTML=${{
                __html: '(window.adsbygoogle = window.adsbygoogle || []).push({});',
              }}
            ></script>
          `
        : html`
            <div class=${`${adUnit} ${placeholder}`}>
              ${t('components.adBanner.placeholder')}
            </div>
          `}
    </aside>
  `
}

module.exports = AdBanner