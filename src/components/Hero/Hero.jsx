import heroEditorialImg from '../../assets/hero-editorial.jpg'
import { BRAND, HERO_CONTENT } from '../../constants/siteContent'
import { ArrowRightIcon } from '../icons/Icons'
import './Hero.css'

function Hero({ onSelectCollection }) {
  const handleCtaClick = (event, collectionId) => {
    event.preventDefault()
    onSelectCollection?.(collectionId)
  }

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img
          src={heroEditorialImg}
          alt=""
          width="1344"
          height="756"
          className="hero__image"
          fetchPriority="high"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-accent" aria-hidden="true" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </div>

          <h1 id="hero-heading" className="hero__title">
            STYLE THAT
            <br />
            MOVES <span className="hero__title-accent">WITH YOU.</span>
          </h1>

          <p className="hero__subtitle">{HERO_CONTENT.supportingText}</p>

          <div className="hero__actions">
            <a
              href={HERO_CONTENT.primaryCta.href}
              className="hero__cta hero__cta--primary"
              onClick={(event) =>
                handleCtaClick(event, HERO_CONTENT.primaryCta.id)
              }
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRightIcon className="hero__cta-icon" />
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="hero__cta hero__cta--secondary"
              onClick={(event) =>
                handleCtaClick(event, HERO_CONTENT.secondaryCta.id)
              }
            >
              <span>{HERO_CONTENT.secondaryCta.label}</span>
              <ArrowRightIcon className="hero__cta-icon" />
            </a>
          </div>
        </div>

        <div className="hero__meta" aria-hidden="true">
          <span className="hero__meta-tag">{BRAND.edition}</span>
          <span className="hero__meta-divider" />
          <span className="hero__meta-label">MEN &amp; WOMEN ESSENTIALS</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
