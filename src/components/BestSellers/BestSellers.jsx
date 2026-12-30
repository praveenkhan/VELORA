import denimJacketImg from '../../assets/product-denim-jacket.jpg'
import essentialDressImg from '../../assets/product-essential-dress.jpg'
import premiumTeeImg from '../../assets/product-premium-tee.jpg'
import cargoPantsImg from '../../assets/product-cargo-pants.jpg'
import {
  BEST_SELLERS_CONTENT,
  BEST_SELLERS_PRODUCTS,
} from '../../data/bestSellers'
import ProductCard from '../ProductCard/ProductCard'
import './BestSellers.css'

const BEST_SELLER_IMAGES = {
  premiumBasicTee: premiumTeeImg,
  relaxedCargoPants: cargoPantsImg,
  denimJacket: denimJacketImg,
  essentialDress: essentialDressImg,
}

function BestSellers({ onAddToBag, onSelectProduct }) {
  return (
    <section
      id="best-sellers"
      className="best-sellers"
      aria-labelledby="best-sellers-heading"
    >
      <div className="best-sellers__container">
        <header className="best-sellers__header">
          <div className="best-sellers__header-main">
            <div className="best-sellers__eyebrow">
              <span
                className="best-sellers__eyebrow-accent"
                aria-hidden="true"
              />
              <span>{BEST_SELLERS_CONTENT.eyebrow}</span>
            </div>

            <h2 id="best-sellers-heading" className="best-sellers__heading">
              {BEST_SELLERS_CONTENT.heading}
            </h2>

            <p className="best-sellers__subtitle">
              {BEST_SELLERS_CONTENT.subtitle}
            </p>
          </div>

          <div className="best-sellers__header-meta" aria-hidden="true">
            <span className="best-sellers__header-dot" />
            <span>{BEST_SELLERS_CONTENT.metaLabel}</span>
          </div>
        </header>

        <div className="best-sellers__grid">
          {BEST_SELLERS_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              imageSrc={BEST_SELLER_IMAGES[product.imageKey]}
              badgeLabel={product.badge}
              badgeAriaLabel="Best seller"
              badgeVariant="dark"
              onAddToBag={onAddToBag}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSellers
