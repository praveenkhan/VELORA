import { useEffect, useRef, useState } from 'react'
import { ArrowRightIcon, BagIcon } from '../../components/icons/Icons'
import ProductCard from '../../components/ProductCard/ProductCard'
import {
  PRODUCT_IMAGE_ASSETS,
  getRelatedProducts,
} from '../../data/catalog'
import './ProductDetailsPage.css'

const MAX_QUANTITY = 10

function ProductDetailsPage({
  product,
  onAddToBag,
  onBuyNow,
  onNavigate,
  onSelectProduct,
}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState('')
  const [addedMessage, setAddedMessage] = useState('')
  const [justAdded, setJustAdded] = useState(false)
  const firstSizeBtnRef = useRef(null)
  const addedTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) {
        window.clearTimeout(addedTimerRef.current)
      }
    }
  }, [])

  if (!product) {
    return (
      <section className="pdp-not-found" aria-labelledby="pdp-missing-heading">
        <div className="pdp-not-found__container">
          <div className="pdp-eyebrow">
            <span className="pdp-eyebrow__accent" aria-hidden="true" />
            <span>404 / PRODUCT UNAVAILABLE</span>
          </div>
          <h1 id="pdp-missing-heading" className="pdp-not-found__title">
            PRODUCT NOT FOUND
          </h1>
          <p className="pdp-not-found__copy">
            The piece you are looking for is unavailable or has moved. Explore
            our latest Men&apos;s and Women&apos;s collections below.
          </p>
          <div className="pdp-not-found__actions">
            <button
              type="button"
              className="pdp-not-found__btn pdp-not-found__btn--primary"
              onClick={() => onNavigate?.('home')}
            >
              <span>BACK TO HOME</span>
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              className="pdp-not-found__btn"
              onClick={() => onNavigate?.('men')}
            >
              <span>SHOP MEN</span>
            </button>
            <button
              type="button"
              className="pdp-not-found__btn"
              onClick={() => onNavigate?.('women')}
            >
              <span>SHOP WOMEN</span>
            </button>
          </div>
        </div>
      </section>
    )
  }

  const collectionRoute = product.collection === 'women' ? 'women' : 'men'
  const collectionLabel = product.collection === 'women' ? 'Women' : 'Men'
  const activeSlide = product.gallery[activeSlideIndex] || product.gallery[0]
  const relatedProducts = getRelatedProducts(product, 4)

  const handleSizeSelect = (size) => {
    setSelectedSize(size)
    if (sizeError) {
      setSizeError('')
    }
    if (addedMessage) {
      setAddedMessage('')
    }
  }

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
    if (addedMessage) {
      setAddedMessage('')
    }
  }

  const handleIncrement = () => {
    setQuantity((prev) => Math.min(MAX_QUANTITY, prev + 1))
    if (addedMessage) {
      setAddedMessage('')
    }
  }

  const ensureSizeSelected = (actionPhrase) => {
    if (selectedSize) {
      setSizeError('')
      return true
    }

    setAddedMessage('')
    setSizeError(`Please select a size (XS–XL) before ${actionPhrase}.`)
    firstSizeBtnRef.current?.focus()
    return false
  }

  const handleAddToBag = () => {
    if (!ensureSizeSelected('adding to bag')) return

    onAddToBag?.(product, {
      productId: product.id,
      size: selectedSize,
      quantity,
    })
    setAddedMessage(
      `Added ${quantity} × ${product.name} (Size ${selectedSize}) to your bag.`,
    )
    setJustAdded(true)
    if (addedTimerRef.current) {
      window.clearTimeout(addedTimerRef.current)
    }
    addedTimerRef.current = window.setTimeout(() => {
      setJustAdded(false)
    }, 1400)
  }

  const handleBuyNow = () => {
    if (!ensureSizeSelected('proceeding to checkout')) return

    onBuyNow?.(product, {
      productId: product.id,
      size: selectedSize,
      quantity,
    })
  }

  return (
    <div className="pdp-page">
      <section className="pdp-section" aria-labelledby="pdp-product-title">
        <div className="pdp-container">
          <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="pdp-breadcrumb__link"
              onClick={(event) => {
                event.preventDefault()
                onNavigate?.('home')
              }}
            >
              Home
            </a>
            <span className="pdp-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <a
              href={`/${collectionRoute}`}
              className="pdp-breadcrumb__link"
              onClick={(event) => {
                event.preventDefault()
                onNavigate?.(collectionRoute)
              }}
            >
              {collectionLabel}
            </a>
            <span className="pdp-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="pdp-breadcrumb__current">
              {product.name}
            </span>
          </nav>

          <div className="pdp-layout">
            {/* Left Column: Gallery + Thumbnails */}
            <div className="pdp-gallery">
              <div
                className="pdp-thumbs"
                role="group"
                aria-label="Product image gallery thumbnails"
              >
                {product.gallery.map((slide, index) => {
                  const isActive = index === activeSlideIndex
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      className={`pdp-thumb${isActive ? ' is-active' : ''}`}
                      aria-label={`View ${slide.label}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveSlideIndex(index)}
                    >
                      <img
                        src={slide.src}
                        alt=""
                        className="pdp-thumb__img"
                        style={{
                          objectPosition: slide.objectPosition,
                          transform:
                            slide.zoomScale > 1
                              ? `scale(${slide.zoomScale})`
                              : undefined,
                        }}
                      />
                    </button>
                  )
                })}
              </div>

              <div className="pdp-stage">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="pdp-stage__img"
                  style={{
                    objectPosition: activeSlide.objectPosition,
                    transform:
                      activeSlide.zoomScale > 1
                        ? `scale(${activeSlide.zoomScale})`
                        : undefined,
                  }}
                />
                {product.badge && (
                  <span
                    className={`pdp-stage__badge pdp-stage__badge--${
                      product.badgeVariant || 'dark'
                    }`}
                  >
                    {product.badgeVariant !== 'accent' && (
                      <span
                        className="pdp-stage__badge-dot"
                        aria-hidden="true"
                      />
                    )}
                    <span>{product.badge}</span>
                  </span>
                )}
                <span className="pdp-stage__caption" aria-hidden="true">
                  0{activeSlideIndex + 1} / {activeSlide.label}
                </span>
              </div>
            </div>

            {/* Right Column: Product Info & Controls */}
            <div className="pdp-details">
              <div className="pdp-eyebrow">
                <span className="pdp-eyebrow__accent" aria-hidden="true" />
                <span>
                  {collectionLabel} / {product.category}
                </span>
              </div>

              <h1 id="pdp-product-title" className="pdp-title">
                {product.name}
              </h1>

              <p className="pdp-price">${product.price} USD</p>

              <p className="pdp-description">{product.description}</p>

              {/* Size Selection */}
              <div className="pdp-block">
                <div className="pdp-block__header">
                  <span id="pdp-size-label" className="pdp-block__label">
                    Select Size
                  </span>
                  <span className="pdp-block__hint">
                    {selectedSize ? `Selected: ${selectedSize}` : 'Required'}
                  </span>
                </div>

                <div
                  className={`pdp-sizes${sizeError ? ' is-invalid' : ''}`}
                  role="group"
                  aria-labelledby="pdp-size-label"
                >
                  {product.sizes.map((size, index) => {
                    const isSelected = selectedSize === size
                    return (
                      <button
                        key={size}
                        ref={index === 0 ? firstSizeBtnRef : undefined}
                        type="button"
                        className={`pdp-size-btn${
                          isSelected ? ' is-selected' : ''
                        }`}
                        aria-pressed={isSelected}
                        onClick={() => handleSizeSelect(size)}
                      >
                        {size}
                      </button>
                    )
                  })}
                </div>

                {sizeError && (
                  <p className="pdp-error" role="alert">
                    {sizeError}
                  </p>
                )}
              </div>

              {/* Quantity, Add to Bag & Buy Now */}
              <div className="pdp-purchase-group">
                <div className="pdp-purchase">
                  <div className="pdp-qty" aria-label="Quantity selector">
                    <button
                      type="button"
                      className="pdp-qty__btn"
                      aria-label="Decrease quantity"
                      disabled={quantity <= 1}
                      onClick={handleDecrement}
                    >
                      −
                    </button>
                    <span
                      className="pdp-qty__value"
                      aria-live="polite"
                      aria-label={`Quantity ${quantity}`}
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      className="pdp-qty__btn"
                      aria-label="Increase quantity"
                      disabled={quantity >= MAX_QUANTITY}
                      onClick={handleIncrement}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className={`pdp-add-btn${justAdded ? ' is-added' : ''}`}
                    onClick={handleAddToBag}
                  >
                    <BagIcon className="pdp-add-btn__icon" />
                    <span>{justAdded ? 'ADDED TO BAG' : 'ADD TO BAG'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="pdp-buy-btn"
                  onClick={handleBuyNow}
                >
                  <span>BUY NOW</span>
                  <ArrowRightIcon className="pdp-buy-btn__icon" />
                </button>
              </div>

              {addedMessage && (
                <div className="pdp-success" role="status" aria-live="polite">
                  <span className="pdp-success__dot" aria-hidden="true" />
                  <p className="pdp-success__text">{addedMessage}</p>
                </div>
              )}

              {/* Material, Fit, Care Specs */}
              <dl className="pdp-specs" aria-label="Product specifications">
                <div className="pdp-specs__row">
                  <dt className="pdp-specs__term">Material</dt>
                  <dd className="pdp-specs__value">{product.material}</dd>
                </div>
                <div className="pdp-specs__row">
                  <dt className="pdp-specs__term">Fit</dt>
                  <dd className="pdp-specs__value">{product.fit}</dd>
                </div>
                <div className="pdp-specs__row">
                  <dt className="pdp-specs__term">Care Instructions</dt>
                  <dd className="pdp-specs__value">{product.care}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section
        className="pdp-related"
        aria-labelledby="pdp-related-heading"
      >
        <div className="pdp-container">
          <header className="pdp-related__header">
            <div className="pdp-related__header-main">
              <div className="pdp-eyebrow">
                <span className="pdp-eyebrow__accent" aria-hidden="true" />
                <span>Complete The Look</span>
              </div>
              <h2 id="pdp-related-heading" className="pdp-related__heading">
                RELATED PRODUCTS
              </h2>
            </div>

            <button
              type="button"
              className="pdp-related__view-all"
              onClick={() => onNavigate?.(collectionRoute)}
            >
              <span>VIEW ALL {collectionLabel.toUpperCase()}</span>
              <ArrowRightIcon />
            </button>
          </header>

          <div className="pdp-related__grid">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.id}
                product={related}
                imageSrc={PRODUCT_IMAGE_ASSETS[related.imageKey]}
                badgeLabel={related.badge}
                badgeAriaLabel={related.badge}
                badgeVariant={related.badgeVariant || 'dark'}
                showCategory
                onAddToBag={onAddToBag}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductDetailsPage
