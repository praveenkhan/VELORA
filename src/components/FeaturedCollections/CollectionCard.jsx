import { ArrowRightIcon } from '../icons/Icons'

function CollectionCard({
  id,
  index,
  title,
  description,
  ctaLabel,
  href,
  imageSrc,
  imageAlt,
  onSelect,
}) {
  const handleClick = (event) => {
    event.preventDefault()
    onSelect?.(id, title)
  }

  return (
    <article
      id={id}
      className="collection-card"
      aria-labelledby={`collection-title-${id}`}
    >
      <div className="collection-card__media">
        <img
          src={imageSrc}
          alt={imageAlt}
          width="864"
          height="1152"
          loading="lazy"
          className="collection-card__image"
          decoding="async"
        />
        <div className="collection-card__scrim" aria-hidden="true" />
      </div>

      <div className="collection-card__top" aria-hidden="true">
        <span className="collection-card__badge">
          <span className="collection-card__badge-dot" />
          <span>{index}</span>
        </span>
      </div>

      <div className="collection-card__content">
        <h3 id={`collection-title-${id}`} className="collection-card__title">
          {title}
        </h3>
        <p className="collection-card__description">{description}</p>
        <a
          href={href}
          className="collection-card__cta"
          onClick={handleClick}
        >
          <span>{ctaLabel}</span>
          <ArrowRightIcon className="collection-card__cta-icon" />
        </a>
      </div>

      <span className="collection-card__accent-bar" aria-hidden="true" />
    </article>
  )
}

export default CollectionCard
