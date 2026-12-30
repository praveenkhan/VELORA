import { useMemo, useState } from 'react'
import menBannerImg from '../../assets/men-collection-banner.jpg'
import boxyHoodieImg from '../../assets/product-boxy-hoodie.jpg'
import cargoPantsImg from '../../assets/product-cargo-pants.jpg'
import oversizedTeeImg from '../../assets/product-oversized-tee.jpg'
import premiumTeeImg from '../../assets/product-premium-tee.jpg'
import relaxedShirtImg from '../../assets/product-relaxed-shirt.jpg'
import straightJeansImg from '../../assets/product-straight-jeans.jpg'
import taperedJeansImg from '../../assets/product-tapered-jeans.jpg'
import utilityOvershirtImg from '../../assets/product-utility-overshirt.jpg'
import { ChevronDownIcon } from '../../components/Footer/FooterIcons'
import ProductCard from '../../components/ProductCard/ProductCard'
import {
  MENS_CATEGORIES,
  MENS_COLLECTION_CONTENT,
  MENS_PRODUCTS,
  MENS_SORT_OPTIONS,
} from '../../data/mensCollection'
import './MensCollectionPage.css'

const MENS_PRODUCT_IMAGES = {
  oversizedTee: oversizedTeeImg,
  relaxedShirt: relaxedShirtImg,
  straightJeans: straightJeansImg,
  relaxedCargoPants: cargoPantsImg,
  premiumBasicTee: premiumTeeImg,
  utilityOvershirt: utilityOvershirtImg,
  taperedJeans: taperedJeansImg,
  boxyHoodie: boxyHoodieImg,
}

function MensCollectionPage({ onAddToBag, onNavigateHome, onSelectProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')

  const filteredAndSortedProducts = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? MENS_PRODUCTS
        : MENS_PRODUCTS.filter((item) => item.category === selectedCategory)

    const sorted = [...filtered]
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price || a.featuredOrder - b.featuredOrder)
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price || a.featuredOrder - b.featuredOrder)
    } else {
      sorted.sort((a, b) => a.featuredOrder - b.featuredOrder)
    }
    return sorted
  }, [selectedCategory, sortBy])

  const handleBreadcrumbHome = (event) => {
    event.preventDefault()
    onNavigateHome?.()
  }

  return (
    <div className="mens-page">
      <section className="mens-banner" aria-labelledby="mens-page-heading">
        <div className="mens-banner__media" aria-hidden="true">
          <img
            src={menBannerImg}
            alt=""
            width="1344"
            height="756"
            className="mens-banner__image"
            fetchPriority="high"
          />
          <div className="mens-banner__scrim" />
        </div>

        <div className="mens-banner__container">
          <nav className="mens-banner__breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="mens-banner__breadcrumb-link"
              onClick={handleBreadcrumbHome}
            >
              {MENS_COLLECTION_CONTENT.breadcrumbHome}
            </a>
            <span className="mens-banner__breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">
              {MENS_COLLECTION_CONTENT.breadcrumbCurrent}
            </span>
          </nav>

          <div className="mens-banner__eyebrow">
            <span className="mens-banner__eyebrow-accent" aria-hidden="true" />
            <span>{MENS_COLLECTION_CONTENT.eyebrow}</span>
          </div>

          <h1 id="mens-page-heading" className="mens-banner__title">
            {MENS_COLLECTION_CONTENT.title}
          </h1>

          <p className="mens-banner__subtitle">
            {MENS_COLLECTION_CONTENT.subtitle}
          </p>
        </div>
      </section>

      <section className="mens-catalog" aria-label="Men's product catalog">
        <div className="mens-toolbar">
          <div
            className="mens-filters"
            role="group"
            aria-label="Filter by category"
          >
            {MENS_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  className={`mens-filter-btn${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                >
                  {isActive && (
                    <span className="mens-filter-dot" aria-hidden="true" />
                  )}
                  <span>{category}</span>
                </button>
              )
            })}
          </div>

          <div className="mens-controls">
            <p className="mens-count" role="status" aria-live="polite">
              Showing {filteredAndSortedProducts.length}{' '}
              {filteredAndSortedProducts.length === 1 ? 'product' : 'products'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </p>

            <div className="mens-sort">
              <label htmlFor="mens-sort-select" className="mens-sort__label">
                Sort by
              </label>
              <div className="mens-sort__wrap">
                <select
                  id="mens-sort-select"
                  className="mens-sort__select"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  {MENS_SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="mens-sort__chevron" />
              </div>
            </div>
          </div>
        </div>

        {filteredAndSortedProducts.length > 0 ? (
          <div className="mens-grid">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                imageSrc={MENS_PRODUCT_IMAGES[product.imageKey]}
                badgeLabel={product.badge}
                badgeAriaLabel={product.badge}
                badgeVariant={product.badgeVariant || 'dark'}
                showCategory
                onAddToBag={onAddToBag}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <p className="mens-empty">No products found in this category.</p>
        )}
      </section>
    </div>
  )
}

export default MensCollectionPage
