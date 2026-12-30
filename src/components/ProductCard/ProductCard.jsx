import { useEffect, useRef, useState } from 'react'
import { resolveCanonicalProductId } from '../../data/catalog'
import { getProductPath } from '../../utils/router'
import { BagIcon } from '../icons/Icons'
import './ProductCard.css'

function ProductCard({
  product,
  imageSrc,
  badgeLabel,
  badgeAriaLabel,
  badgeVariant = 'dark',
  showCategory = false,
  onAddToBag,
  onSelectProduct,
}) {
  const [justAdded, setJustAdded] = useState(false)
  const resetTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const productHref = getProductPath(resolveCanonicalProductId(product.id))

  const handleAddClick = () => {
    const canonicalId = resolveCanonicalProductId(product.id)
    onAddToBag?.(product, {
      productId: canonicalId,
      size: product.defaultSize || 'M',
      quantity: 1,
    })
    setJustAdded(true)
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current)
    }
    resetTimerRef.current = window.setTimeout(() => {
      setJustAdded(false)
    }, 1400)
  }

  const handleSelectClick = (event) => {
    if (!onSelectProduct) return
    event.preventDefault()
    onSelectProduct(product)
  }

  const resolvedBadge = badgeLabel ?? product.badge
  const resolvedBadgeAria =
    badgeAriaLabel ?? product.badgeAriaLabel ?? resolvedBadge

  return (
    <article
      className="velora-product-card"
      aria-labelledby={`product-title-${product.id}`}
    >
      <div className="velora-product-card__media">
        <a
          href={productHref}
          className="velora-product-card__media-link"
          aria-label={`View ${product.name} details`}
          onClick={handleSelectClick}
        >
          <img
            src={imageSrc}
            alt={product.imageAlt}
            width="864"
            height="1152"
            loading="lazy"
            className="velora-product-card__image"
            decoding="async"
          />
        </a>

        {resolvedBadge && (
          <span
            className={`velora-product-card__badge velora-product-card__badge--${badgeVariant}`}
            aria-label={resolvedBadgeAria}
          >
            {badgeVariant === 'dark' && (
              <span
                className="velora-product-card__badge-dot"
                aria-hidden="true"
              />
            )}
            <span>{resolvedBadge}</span>
          </span>
        )}

        <span className="velora-product-card__accent-bar" aria-hidden="true" />
      </div>

      <div className="velora-product-card__body">
        <div className="velora-product-card__meta">
          {showCategory && product.category && (
            <span className="velora-product-card__category">
              {product.category}
            </span>
          )}
          <div className="velora-product-card__info">
            <h3
              id={`product-title-${product.id}`}
              className="velora-product-card__name"
            >
              <a
                href={productHref}
                className="velora-product-card__name-link"
                onClick={handleSelectClick}
              >
                {product.name}
              </a>
            </h3>
            <p className="velora-product-card__price">${product.price}</p>
          </div>
        </div>

        <button
          type="button"
          className={`velora-product-card__btn${justAdded ? ' is-added' : ''}`}
          aria-label={
            justAdded
              ? `${product.name} added to bag`
              : `Add ${product.name} to bag`
          }
          onClick={handleAddClick}
        >
          <BagIcon className="velora-product-card__btn-icon" />
          <span>{justAdded ? 'ADDED TO BAG' : 'ADD TO BAG'}</span>
        </button>
      </div>
    </article>
  )
}

export default ProductCard
