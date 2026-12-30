import brandStoryImg from '../../assets/brand-story.jpg'
import collectionMenImg from '../../assets/collection-men.jpg'
import collectionWomenImg from '../../assets/collection-women.jpg'
import { ArrowRightIcon } from '../../components/icons/Icons'
import {
  ABOUT_CTA,
  ABOUT_EDITORIAL,
  ABOUT_HERO,
  ABOUT_PHILOSOPHY,
  ABOUT_POSITIONING,
  ABOUT_VISION_MISSION,
} from '../../data/about'
import { ROUTES } from '../../utils/router'
import './AboutPage.css'

function AboutPage({ onNavigate }) {
  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  return (
    <div className="about-page">
      {/* Intro & Breadcrumb Section */}
      <section className="about-hero" aria-labelledby="about-page-heading">
        <div className="about-container">
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <a
              href={ROUTES.home}
              className="about-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="about-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="about-breadcrumb__current">
              About Us
            </span>
          </nav>

          <header className="about-hero__header">
            <div className="about-eyebrow">
              <span className="about-eyebrow__accent" aria-hidden="true" />
              <span>{ABOUT_HERO.eyebrow}</span>
            </div>

            <h1 id="about-page-heading" className="about-hero__title">
              {ABOUT_HERO.titleLead}
              <br />
              <span className="about-hero__title-accent">
                {ABOUT_HERO.titleAccent}
              </span>
            </h1>

            <div className="about-hero__bottom">
              <p className="about-hero__intro">{ABOUT_HERO.intro}</p>

              <div className="about-hero__meta">
                <span className="about-hero__dot" aria-hidden="true" />
                <span>{ABOUT_HERO.metaLabel}</span>
              </div>
            </div>
          </header>
        </div>
      </section>

      {/* Brand Vision & Mission */}
      <section
        className="about-vision"
        aria-labelledby="about-vision-mission-heading"
      >
        <div className="about-container">
          <h2 id="about-vision-mission-heading" className="sr-only">
            Brand Vision and Mission
          </h2>

          <div className="about-vision__grid">
            {ABOUT_VISION_MISSION.map((block) => (
              <article key={block.id} className="about-vision-card">
                <div className="about-vision-card__rule" aria-hidden="true" />
                <div className="about-vision-card__top">
                  <span className="about-vision-card__index">
                    {block.index}
                  </span>
                  <span className="about-vision-card__label">
                    {block.label}
                  </span>
                </div>

                <h3 className="about-vision-card__heading">{block.heading}</h3>
                <p className="about-vision-card__copy">{block.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Brand Imagery */}
      <section
        className="about-editorial"
        aria-labelledby="about-editorial-heading"
      >
        <div className="about-container">
          <header className="about-section-head">
            <div className="about-eyebrow">
              <span className="about-eyebrow__accent" aria-hidden="true" />
              <span>{ABOUT_EDITORIAL.eyebrow}</span>
            </div>
            <h2 id="about-editorial-heading" className="about-section-title">
              {ABOUT_EDITORIAL.heading}
            </h2>
            <p className="about-section-subtitle">{ABOUT_EDITORIAL.subtitle}</p>
          </header>

          <div className="about-editorial__grid">
            <figure className="about-editorial-frame about-editorial-frame--lead">
              <div className="about-editorial-frame__media">
                <img
                  src={brandStoryImg}
                  alt={ABOUT_EDITORIAL.mainAlt}
                  width="864"
                  height="1152"
                  loading="lazy"
                  decoding="async"
                  className="about-editorial-frame__img"
                />
                <span
                  className="about-editorial-frame__bar"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="about-editorial-frame__caption">
                {ABOUT_EDITORIAL.mainCaption}
              </figcaption>
            </figure>

            <div className="about-editorial__stack">
              <figure className="about-editorial-frame">
                <div className="about-editorial-frame__media about-editorial-frame__media--wide">
                  <img
                    src={collectionMenImg}
                    alt={ABOUT_EDITORIAL.menAlt}
                    width="864"
                    height="1152"
                    loading="lazy"
                    decoding="async"
                    className="about-editorial-frame__img about-editorial-frame__img--top"
                  />
                  <span
                    className="about-editorial-frame__bar"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="about-editorial-frame__caption">
                  {ABOUT_EDITORIAL.menCaption}
                </figcaption>
              </figure>

              <figure className="about-editorial-frame">
                <div className="about-editorial-frame__media about-editorial-frame__media--wide">
                  <img
                    src={collectionWomenImg}
                    alt={ABOUT_EDITORIAL.womenAlt}
                    width="864"
                    height="1152"
                    loading="lazy"
                    decoding="async"
                    className="about-editorial-frame__img about-editorial-frame__img--top"
                  />
                  <span
                    className="about-editorial-frame__bar"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="about-editorial-frame__caption">
                  {ABOUT_EDITORIAL.womenCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values & Fashion Philosophy */}
      <section
        className="about-philosophy"
        aria-labelledby="about-philosophy-heading"
      >
        <div className="about-container">
          <div className="about-philosophy__split">
            <div className="about-philosophy__lead">
              <div className="about-eyebrow">
                <span className="about-eyebrow__accent" aria-hidden="true" />
                <span>{ABOUT_PHILOSOPHY.eyebrow}</span>
              </div>
              <h2 id="about-philosophy-heading" className="about-section-title">
                {ABOUT_PHILOSOPHY.heading}
              </h2>
              <blockquote className="about-philosophy__quote">
                &ldquo;{ABOUT_PHILOSOPHY.quote}&rdquo;
              </blockquote>
            </div>

            <div className="about-values-grid">
              {ABOUT_PHILOSOPHY.values.map((value) => (
                <article key={value.index} className="about-value-card">
                  <span className="about-value-card__index">
                    {value.index}
                  </span>
                  <h3 className="about-value-card__title">{value.title}</h3>
                  <p className="about-value-card__copy">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Affordable Premium Positioning (Dark Contrast Band) */}
      <section
        className="about-positioning"
        aria-labelledby="about-positioning-heading"
      >
        <div className="about-container">
          <div className="about-positioning__top">
            <div>
              <div className="about-eyebrow about-eyebrow--light">
                <span className="about-eyebrow__accent" aria-hidden="true" />
                <span>{ABOUT_POSITIONING.eyebrow}</span>
              </div>

              <h2
                id="about-positioning-heading"
                className="about-positioning__heading"
              >
                {ABOUT_POSITIONING.headingLead}
                <br />
                <span className="about-positioning__accent">
                  {ABOUT_POSITIONING.headingAccent}
                </span>
              </h2>
            </div>

            <p className="about-positioning__copy">{ABOUT_POSITIONING.copy}</p>
          </div>

          <div className="about-pillars">
            {ABOUT_POSITIONING.pillars.map((pillar) => (
              <article key={pillar.title} className="about-pillar">
                <span className="about-pillar__label">{pillar.label}</span>
                <h3 className="about-pillar__title">{pillar.title}</h3>
                <p className="about-pillar__text">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Now CTA Band */}
      <section className="about-cta" aria-labelledby="about-cta-heading">
        <div className="about-container">
          <div className="about-cta__card">
            <div className="about-cta__top-rule" aria-hidden="true" />

            <div className="about-cta__content">
              <div className="about-eyebrow">
                <span className="about-eyebrow__accent" aria-hidden="true" />
                <span>{ABOUT_CTA.eyebrow}</span>
              </div>
              <h2 id="about-cta-heading" className="about-cta__heading">
                {ABOUT_CTA.heading}
              </h2>
              <p className="about-cta__copy">{ABOUT_CTA.copy}</p>
            </div>

            <div className="about-cta__actions">
              <a
                href={ROUTES.men}
                className="about-cta__btn about-cta__btn--primary"
                onClick={(event) => handleNavClick(event, 'men')}
              >
                <span>{ABOUT_CTA.primaryLabel}</span>
                <ArrowRightIcon className="about-cta__btn-icon" />
              </a>

              <a
                href={ROUTES.women}
                className="about-cta__btn"
                onClick={(event) => handleNavClick(event, 'women')}
              >
                <span>{ABOUT_CTA.secondaryLabel}</span>
              </a>

              <a
                href="/#new-arrivals"
                className="about-cta__btn"
                onClick={(event) => handleNavClick(event, 'new-arrivals')}
              >
                <span>{ABOUT_CTA.tertiaryLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
