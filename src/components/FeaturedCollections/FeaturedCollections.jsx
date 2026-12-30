import collectionMenImg from '../../assets/collection-men.jpg'
import collectionWomenImg from '../../assets/collection-women.jpg'
import { FEATURED_COLLECTIONS_CONTENT } from '../../constants/siteContent'
import CollectionCard from './CollectionCard'
import './FeaturedCollections.css'

const COLLECTION_IMAGES = {
  men: collectionMenImg,
  women: collectionWomenImg,
}

function FeaturedCollections({ onSelectCollection }) {
  return (
    <section
      id="featured-collections"
      className="collections"
      aria-labelledby="featured-collections-heading"
    >
      <div className="collections__container">
        <header className="collections__header">
          <div className="collections__header-main">
            <div className="collections__eyebrow">
              <span className="collections__eyebrow-accent" aria-hidden="true" />
              <span>{FEATURED_COLLECTIONS_CONTENT.eyebrow}</span>
            </div>

            <h2
              id="featured-collections-heading"
              className="collections__heading"
            >
              {FEATURED_COLLECTIONS_CONTENT.heading}
            </h2>

            <p className="collections__subtitle">
              {FEATURED_COLLECTIONS_CONTENT.supportingText}
            </p>
          </div>

          <div className="collections__header-meta" aria-hidden="true">
            <span className="collections__header-dot" />
            <span>{FEATURED_COLLECTIONS_CONTENT.metaLabel}</span>
          </div>
        </header>

        <div className="collections__grid">
          {FEATURED_COLLECTIONS_CONTENT.collections.map((collection) => (
            <CollectionCard
              key={collection.id}
              id={collection.id}
              index={collection.index}
              title={collection.title}
              description={collection.description}
              ctaLabel={collection.ctaLabel}
              href={collection.href}
              imageSrc={COLLECTION_IMAGES[collection.id]}
              imageAlt={collection.imageAlt}
              onSelect={onSelectCollection}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCollections
