import { ArrowRightIcon, BagIcon, TrashIcon } from '../../components/icons/Icons'
import { getProductById } from '../../data/catalog'
import { getProductPath } from '../../utils/router'
import './CartPage.css'

function CartPage({
  cartItems = [],
  onNavigate,
  onSelectProduct,
  onRemoveItem,
  onCheckout,
}) {
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  const handleProductClick = (event, product, itemId) => {
    if (!product || !onSelectProduct) return
    event.preventDefault()
    onSelectProduct({ ...product, id: itemId })
  }

  return (
    <div className="cart-page">
      <section className="cart-section" aria-labelledby="cart-page-heading">
        <div className="cart-container">
          <nav className="cart-breadcrumb" aria-label="Breadcrumb">
            <a
              href="/"
              className="cart-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="cart-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="cart-breadcrumb__current">
              Shopping Bag
            </span>
          </nav>

          <header className="cart-header">
            <div className="cart-header__main">
              <div className="cart-eyebrow">
                <span className="cart-eyebrow__accent" aria-hidden="true" />
                <span>Your Selection</span>
              </div>
              <h1 id="cart-page-heading" className="cart-title">
                SHOPPING BAG
              </h1>
            </div>

            <div className="cart-header__meta">
              <span className="cart-header__dot" aria-hidden="true" />
              <span>
                {totalCount} {totalCount === 1 ? 'ITEM' : 'ITEMS'}
              </span>
            </div>
          </header>

          {cartItems.length === 0 ? (
            <div className="cart-empty" role="region" aria-label="Empty bag">
              <div className="cart-empty__icon-wrap" aria-hidden="true">
                <BagIcon className="cart-empty__icon" />
                <span className="cart-empty__icon-dot" />
              </div>

              <h2 className="cart-empty__title">YOUR BAG IS EMPTY</h2>
              <p className="cart-empty__copy">
                Looks like you haven&apos;t added any VELORA essentials yet.
                Explore our latest streetwear drops to get started.
              </p>

              <div className="cart-empty__actions">
                <a
                  href="/"
                  className="cart-empty__btn cart-empty__btn--primary"
                  onClick={(event) => handleNavClick(event, 'home')}
                >
                  <span>CONTINUE SHOPPING</span>
                  <ArrowRightIcon className="cart-empty__btn-icon" />
                </a>

                <a
                  href="/men"
                  className="cart-empty__btn"
                  onClick={(event) => handleNavClick(event, 'men')}
                >
                  <span>SHOP MEN</span>
                </a>

                <a
                  href="/women"
                  className="cart-empty__btn"
                  onClick={(event) => handleNavClick(event, 'women')}
                >
                  <span>SHOP WOMEN</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items" role="list" aria-label="Cart items">
                {cartItems.map((item) => {
                  const catalogProduct = getProductById(item.id)
                  const productHref = getProductPath(item.id)
                  const itemSubtotal = item.price * item.quantity

                  return (
                    <article
                      key={`${item.id}-${item.size}`}
                      className="cart-item"
                      role="listitem"
                    >
                      <a
                        href={productHref}
                        className="cart-item__media"
                        aria-label={`View ${item.name}`}
                        onClick={(event) =>
                          handleProductClick(event, catalogProduct, item.id)
                        }
                      >
                        {catalogProduct?.primaryImage && (
                          <img
                            src={catalogProduct.primaryImage}
                            alt={catalogProduct.imageAlt || item.name}
                            width="864"
                            height="1152"
                            className="cart-item__img"
                            decoding="async"
                          />
                        )}
                      </a>

                      <div className="cart-item__content">
                        <div className="cart-item__top">
                          <div className="cart-item__heading-group">
                            {catalogProduct?.category && (
                              <span className="cart-item__category">
                                {catalogProduct.category}
                              </span>
                            )}
                            <h2 className="cart-item__name">
                              <a
                                href={productHref}
                                className="cart-item__name-link"
                                onClick={(event) =>
                                  handleProductClick(
                                    event,
                                    catalogProduct,
                                    item.id,
                                  )
                                }
                              >
                                {item.name}
                              </a>
                            </h2>
                          </div>

                          <p className="cart-item__subtotal">
                            <span className="cart-item__subtotal-label">
                              Subtotal
                            </span>
                            <span>${itemSubtotal}</span>
                          </p>
                        </div>

                        <div className="cart-item__bottom">
                          <dl className="cart-item__details">
                            <div className="cart-item__detail">
                              <dt className="cart-item__detail-term">Size</dt>
                              <dd className="cart-item__detail-value">
                                {item.size}
                              </dd>
                            </div>

                            <div className="cart-item__detail">
                              <dt className="cart-item__detail-term">Price</dt>
                              <dd className="cart-item__detail-value">
                                ${item.price}
                              </dd>
                            </div>

                            <div className="cart-item__detail">
                              <dt className="cart-item__detail-term">Quantity</dt>
                              <dd className="cart-item__detail-value">
                                {item.quantity}
                              </dd>
                            </div>
                          </dl>

                          <button
                            type="button"
                            className="cart-item__remove"
                            aria-label={`Remove ${item.name} size ${item.size} from bag`}
                            onClick={() => onRemoveItem?.(item.id, item.size)}
                          >
                            <TrashIcon className="cart-item__remove-icon" />
                            <span>REMOVE</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>

              <aside
                className="cart-summary"
                aria-labelledby="cart-summary-heading"
              >
                <div className="cart-summary__card">
                  <div className="cart-summary__top-rule" aria-hidden="true" />
                  <h2 id="cart-summary-heading" className="cart-summary__title">
                    ORDER SUMMARY
                  </h2>

                  <dl className="cart-summary__rows">
                    <div className="cart-summary__row">
                      <dt className="cart-summary__label">Items</dt>
                      <dd className="cart-summary__value">{totalCount}</dd>
                    </div>

                    <div className="cart-summary__row">
                      <dt className="cart-summary__label">Shipping</dt>
                      <dd className="cart-summary__value cart-summary__value--muted">
                        Calculated later
                      </dd>
                    </div>

                    <div className="cart-summary__row cart-summary__row--total">
                      <dt className="cart-summary__total-label">Subtotal</dt>
                      <dd className="cart-summary__total-value">
                        ${cartSubtotal} USD
                      </dd>
                    </div>
                  </dl>

                  <p className="cart-summary__note">
                    Taxes and international shipping options are calculated at
                    checkout.
                  </p>

                  <div className="cart-summary__actions">
                    <button
                      type="button"
                      className="cart-summary__checkout"
                      onClick={() =>
                        onCheckout ? onCheckout() : onNavigate?.('checkout')
                      }
                    >
                      <span>CHECKOUT</span>
                      <ArrowRightIcon className="cart-summary__btn-icon" />
                    </button>

                    <a
                      href="/"
                      className="cart-summary__continue"
                      onClick={(event) => handleNavClick(event, 'home')}
                    >
                      <span>CONTINUE SHOPPING</span>
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default CartPage
