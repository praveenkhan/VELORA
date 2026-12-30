import { useMemo, useState } from 'react'
import essentialDressImg from '../../assets/product-essential-dress.jpg'
import blackJeansImg from '../../assets/product-womens-black-jeans.jpg'
import loungePantsImg from '../../assets/product-womens-lounge-pants.jpg'
import mockNeckTopImg from '../../assets/product-womens-mock-top.jpg'
import shirtDressImg from '../../assets/product-womens-shirt-dress.jpg'
import everydayTopImg from '../../assets/product-womens-top.jpg'
import wideLegJeansImg from '../../assets/product-womens-wide-jeans.jpg'
import zipHoodieImg from '../../assets/product-womens-zip-hoodie.jpg'
import womenBannerImg from '../../assets/women-collection-banner.jpg'
import { ChevronDownIcon } from '../../components/Footer/FooterIcons'
import ProductCard from '../../components/ProductCard/ProductCard'
import {
  WOMENS_CATEGORIES,
  WOMENS_COLLECTION_CONTENT,
  WOMENS_PRODUCTS,
  WOMENS_SORT_OPTIONS,
} from '../../data/womensCollection'
import '../MensCollection/MensCollectionPage.css'

const WOMENS_PRODUCT_IMAGES = {
  everydayTop: everydayTopImg,
  essentialDress: essentialDressImg,
  wideLegJeans: wideLegJeansImg,
  zipHoodie: zipHoodieImg,
  mockNeckTop: mockNeckTopImg,
  shirtDress: shirtDressImg,
  blackJeans: blackJeansImg,
  loungePants: loungePantsImg,
}

function WomensCollectionPage({ onAddToBag, onNavigateHome, onSelectProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')

  const filteredAndSortedProducts = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? WOMENS_PRODUCTS
        : WOMENS_PRODUCTS.filter((item) => item.category === selectedCategory)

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
      <section className="mens-banner" aria-labelledby="womens-page-heading">
        <div className="mens-banner__media" aria-hidden="true">
          <img
            src={womenBannerImg}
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
              {WOMENS_COLLECTION_CONTENT.breadcrumbHome}
            </a>
            <span className="mens-banner__breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page">
              {WOMENS_COLLECTION_CONTENT.breadcrumbCurrent}
            </span>
          </nav>

          <div className="mens-banner__eyebrow">
            <span className="mens-banner__eyebrow-accent" aria-hidden="true" />
            <span>{WOMENS_COLLECTION_CONTENT.eyebrow}</span>
          </div>

          <h1 id="womens-page-heading" className="mens-banner__title">
            {WOMENS_COLLECTION_CONTENT.title}
          </h1>

          <p className="mens-banner__subtitle">
            {WOMENS_COLLECTION_CONTENT.subtitle}
          </p>
        </div>
      </section>

      <section className="mens-catalog" aria-label="Women's product catalog">
        <div className="mens-toolbar">
          <div
            className="mens-filters"
            role="group"
            aria-label="Filter by category"
          >
            {WOMENS_CATEGORIES.map((category) => {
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
              <label htmlFor="womens-sort-select" className="mens-sort__label">
                Sort by
              </label>
              <div className="mens-sort__wrap">
                <select
                  id="womens-sort-select"
                  className="mens-sort__select"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  {WOMENS_SORT_OPTIONS.map((option) => (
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
                imageSrc={WOMENS_PRODUCT_IMAGES[product.imageKey]}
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

export default WomensCollectionPage
