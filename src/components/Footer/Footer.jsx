import { useState } from 'react'
import {
  FOOTER_BOTTOM,
  FOOTER_BRAND,
  FOOTER_COLUMNS,
  FOOTER_SOCIAL,
} from '../../data/footer'
import { VeloraBrandMark } from '../icons/Icons'
import {
  ChevronDownIcon,
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
} from './FooterIcons'
import './Footer.css'

const SOCIAL_ICON_MAP = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  pinterest: PinterestIcon,
}

const COUNTRY_CURRENCY_MAP = {
  US: 'USD',
  UK: 'GBP',
  Europe: 'EUR',
}

function Footer({ onSelectNav, onPlaceholderClick }) {
  const [country, setCountry] = useState(FOOTER_BOTTOM.countries[0].value)
  const [currency, setCurrency] = useState(FOOTER_BOTTOM.currencies[0].value)

  const handleLogoClick = (event) => {
    event.preventDefault()
    onSelectNav?.('home')
  }

  const handleLinkClick = (event, link) => {
    event.preventDefault()
    if (link.targetId) {
      onSelectNav?.(link.targetId)
      return
    }
    onPlaceholderClick?.(link.label)
  }

  const handleCountryChange = (event) => {
    const nextCountry = event.target.value
    setCountry(nextCountry)
    if (COUNTRY_CURRENCY_MAP[nextCountry]) {
      setCurrency(COUNTRY_CURRENCY_MAP[nextCountry])
    }
  }

  return (
    <footer className="site-footer" aria-label="Footer">
      <div className="site-footer__container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a
              href="#home"
              className="site-footer__logo"
              aria-label={`${FOOTER_BRAND.name} — ${FOOTER_BRAND.tagline}`}
              onClick={handleLogoClick}
            >
              <VeloraBrandMark className="site-footer__logo-mark" />
              <span className="site-footer__logo-text">
                {FOOTER_BRAND.name}
              </span>
            </a>

            <p className="site-footer__tagline">{FOOTER_BRAND.tagline}</p>
            <p className="site-footer__description">
              {FOOTER_BRAND.description}
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav
              key={column.id}
              className="site-footer__column"
              aria-labelledby={`footer-col-${column.id}`}
            >
              <h2 id={`footer-col-${column.id}`} className="site-footer__heading">
                <span className="site-footer__heading-dot" aria-hidden="true" />
                <span>{column.heading}</span>
              </h2>
              <ul className="site-footer__list">
                {column.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="site-footer__link"
                      onClick={(event) => handleLinkClick(event, link)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div
            className="site-footer__column"
            aria-labelledby="footer-col-social"
          >
            <h2 id="footer-col-social" className="site-footer__heading">
              <span className="site-footer__heading-dot" aria-hidden="true" />
              <span>{FOOTER_SOCIAL.heading}</span>
            </h2>
            <ul className="site-footer__list">
              {FOOTER_SOCIAL.links.map((social) => {
                const IconComponent = SOCIAL_ICON_MAP[social.id]
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      className="site-footer__link site-footer__social-link"
                      onClick={(event) => handleLinkClick(event, social)}
                    >
                      {IconComponent && (
                        <IconComponent className="site-footer__social-icon" />
                      )}
                      <span>{social.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">{FOOTER_BOTTOM.copyright}</p>

          <div className="site-footer__selectors">
            <div className="site-footer__select-group">
              <label
                htmlFor="footer-country-select"
                className="site-footer__select-label"
              >
                Country
              </label>
              <div className="site-footer__select-wrap">
                <select
                  id="footer-country-select"
                  className="site-footer__select"
                  value={country}
                  onChange={handleCountryChange}
                >
                  {FOOTER_BOTTOM.countries.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="site-footer__select-chevron" />
              </div>
            </div>

            <div className="site-footer__select-group">
              <label
                htmlFor="footer-currency-select"
                className="site-footer__select-label"
              >
                Currency
              </label>
              <div className="site-footer__select-wrap">
                <select
                  id="footer-currency-select"
                  className="site-footer__select"
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value)}
                >
                  {FOOTER_BOTTOM.currencies.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="site-footer__select-chevron" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
