import oversizedTeeImg from '../../assets/product-oversized-tee.jpg'
import relaxedShirtImg from '../../assets/product-relaxed-shirt.jpg'
import straightJeansImg from '../../assets/product-straight-jeans.jpg'
import womensTopImg from '../../assets/product-womens-top.jpg'
import {
  NEW_ARRIVALS_CONTENT,
  NEW_ARRIVALS_PRODUCTS,
} from '../../data/products'
import ProductCard from '../ProductCard/ProductCard'
import './NewArrivals.css'

const PRODUCT_IMAGES = {
  oversizedTee: oversizedTeeImg,
  relaxedShirt: relaxedShirtImg,
  straightJeans: straightJeansImg,
  womensTop: womensTopImg,
}

function NewArrivals({ onAddToBag, onSelectProduct }) {
  return (
    <section
      id="new-arrivals"
      className="new-arrivals"
      aria-labelledby="new-arrivals-heading"
    >
      <div className="new-arrivals__container">
        <header className="new-arrivals__header">
          <div className="new-arrivals__header-main">
            <div className="new-arrivals__eyebrow">
              <span
                className="new-arrivals__eyebrow-accent"
                aria-hidden="true"
              />
              <span>{NEW_ARRIVALS_CONTENT.eyebrow}</span>
            </div>

            <h2 id="new-arrivals-heading" className="new-arrivals__heading">
              {NEW_ARRIVALS_CONTENT.heading}
            </h2>

            <p className="new-arrivals__subtitle">
              {NEW_ARRIVALS_CONTENT.subtitle}
            </p>
          </div>

          <div className="new-arrivals__header-meta" aria-hidden="true">
            <span className="new-arrivals__header-dot" />
            <span>{NEW_ARRIVALS_CONTENT.metaLabel}</span>
          </div>
        </header>

        <div className="new-arrivals__grid">
          {NEW_ARRIVALS_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              imageSrc={PRODUCT_IMAGES[product.imageKey]}
              badgeLabel={product.isNew ? 'NEW' : undefined}
              badgeAriaLabel="New arrival"
              badgeVariant="accent"
              onAddToBag={onAddToBag}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewArrivals
