import brandStoryImg from '../../assets/brand-story.jpg'
import { BRAND_STORY_CONTENT } from '../../data/brandStory'
import { ArrowRightIcon } from '../icons/Icons'
import './BrandStory.css'

function BrandStory({ onDiscoverClick }) {
  const handleCtaClick = (event) => {
    event.preventDefault()
    onDiscoverClick?.()
  }

  return (
    <section
      id="brand-story"
      className="brand-story"
      aria-labelledby="brand-story-heading"
    >
      <div className="brand-story__container">
        <div className="brand-story__media">
          <img
            src={brandStoryImg}
            alt={BRAND_STORY_CONTENT.imageAlt}
            width="864"
            height="1152"
            loading="lazy"
            className="brand-story__image"
            decoding="async"
          />
          <span className="brand-story__media-accent" aria-hidden="true" />
        </div>

        <div className="brand-story__content">
          <div className="brand-story__eyebrow">
            <span className="brand-story__eyebrow-accent" aria-hidden="true" />
            <span>{BRAND_STORY_CONTENT.label}</span>
          </div>

          <h2 id="brand-story-heading" className="brand-story__heading">
            {BRAND_STORY_CONTENT.headingLead}{' '}
            <span className="brand-story__heading-accent">
              {BRAND_STORY_CONTENT.headingAccent}
            </span>
          </h2>

          <p className="brand-story__description">
            {BRAND_STORY_CONTENT.description}
          </p>

          <a
            href={BRAND_STORY_CONTENT.ctaHref}
            className="brand-story__cta"
            onClick={handleCtaClick}
          >
            <span>{BRAND_STORY_CONTENT.ctaLabel}</span>
            <ArrowRightIcon className="brand-story__cta-icon" />
          </a>

          <div className="brand-story__meta" aria-hidden="true">
            <span className="brand-story__meta-item brand-story__meta-item--bright">
              {BRAND_STORY_CONTENT.metaLeft}
            </span>
            <span className="brand-story__meta-dot" />
            <span className="brand-story__meta-item">
              {BRAND_STORY_CONTENT.metaRight}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandStory
