import { useState } from 'react'
import { ArrowRightIcon, BagIcon } from '../../components/icons/Icons'
import { getProductById } from '../../data/catalog'
import {
  DEMO_ORDERS,
  ORDERS_PAGE_CONTENT,
  ORDER_STATUS_FILTERS,
} from '../../data/orders'
import { ROUTES, getProductPath } from '../../utils/router'
import './OrdersPage.css'

const STATUS_CLASS_MAP = {
  Processing: 'processing',
  Shipped: 'shipped',
  Delivered: 'delivered',
  Cancelled: 'cancelled',
}

function OrdersPage({ orders = DEMO_ORDERS, onNavigate, onSelectProduct }) {
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [statusFilter, setStatusFilter] = useState('All')
  const [previewEmpty, setPreviewEmpty] = useState(false)

  const baseOrders = previewEmpty
    ? []
    : Array.isArray(orders)
      ? orders
      : []

  const filteredOrders =
    statusFilter === 'All'
      ? baseOrders
      : baseOrders.filter((order) => order.orderStatus === statusFilter)

  const selectedOrder =
    selectedOrderId !== null
      ? baseOrders.find((order) => order.id === selectedOrderId) || null
      : null

  const handleNavClick = (event, targetId) => {
    event.preventDefault()
    onNavigate?.(targetId)
  }

  const handleProductClick = (event, catalogProduct, productId) => {
    if (!catalogProduct || !onSelectProduct) return
    event.preventDefault()
    onSelectProduct({ ...catalogProduct, id: productId })
  }

  const handleToggleEmptyPreview = () => {
    setPreviewEmpty((prev) => !prev)
    setSelectedOrderId(null)
  }

  const renderOrderItemRow = (item) => {
    const catalogProduct = getProductById(item.productId)
    const productHref = getProductPath(item.productId)
    const lineTotal = item.unitPrice * item.quantity

    return (
      <div
        key={`${item.productId}-${item.size}`}
        className="order-product-row"
      >
        <a
          href={productHref}
          className="order-product-row__media"
          aria-label={`View ${item.name}`}
          onClick={(event) =>
            handleProductClick(event, catalogProduct, item.productId)
          }
        >
          {catalogProduct?.primaryImage && (
            <img
              src={catalogProduct.primaryImage}
              alt={catalogProduct.imageAlt || item.name}
              width="864"
              height="1152"
              className="order-product-row__img"
              decoding="async"
            />
          )}
        </a>

        <div className="order-product-row__body">
          <div className="order-product-row__top">
            <div>
              {catalogProduct?.category && (
                <span className="order-product-row__category">
                  {catalogProduct.category}
                </span>
              )}
              <h3 className="order-product-row__name">
                <a
                  href={productHref}
                  className="order-product-row__name-link"
                  onClick={(event) =>
                    handleProductClick(event, catalogProduct, item.productId)
                  }
                >
                  {item.name}
                </a>
              </h3>
            </div>

            <span className="order-product-row__total">${lineTotal}</span>
          </div>

          <dl className="order-product-row__meta">
            <div className="order-product-row__meta-pair">
              <dt className="order-product-row__meta-label">Size</dt>
              <dd className="order-product-row__meta-value">{item.size}</dd>
            </div>

            <div className="order-product-row__meta-pair">
              <dt className="order-product-row__meta-label">Qty</dt>
              <dd className="order-product-row__meta-value">{item.quantity}</dd>
            </div>

            <div className="order-product-row__meta-pair">
              <dt className="order-product-row__meta-label">Price</dt>
              <dd className="order-product-row__meta-value">
                ${item.unitPrice}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    )
  }

  return (
    <div className="orders-page">
      <section
        className="orders-section"
        aria-labelledby="orders-page-heading"
      >
        <div className="orders-container">
          <nav className="orders-breadcrumb" aria-label="Breadcrumb">
            <a
              href={ROUTES.home}
              className="orders-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'home')}
            >
              Home
            </a>
            <span className="orders-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <a
              href={ROUTES.profile}
              className="orders-breadcrumb__link"
              onClick={(event) => handleNavClick(event, 'profile')}
            >
              My Profile
            </a>
            <span className="orders-breadcrumb__sep" aria-hidden="true">
              /
            </span>
            {selectedOrder ? (
              <>
                <a
                  href={ROUTES.orders}
                  className="orders-breadcrumb__link"
                  onClick={(event) => {
                    event.preventDefault()
                    setSelectedOrderId(null)
                  }}
                >
                  My Orders
                </a>
                <span className="orders-breadcrumb__sep" aria-hidden="true">
                  /
                </span>
                <span aria-current="page" className="orders-breadcrumb__current">
                  {selectedOrder.id}
                </span>
              </>
            ) : (
              <span aria-current="page" className="orders-breadcrumb__current">
                My Orders
              </span>
            )}
          </nav>

          <header className="orders-header">
            <div className="orders-header__main">
              <div className="orders-eyebrow">
                <span className="orders-eyebrow__accent" aria-hidden="true" />
                <span>{ORDERS_PAGE_CONTENT.eyebrow}</span>
              </div>
              <h1 id="orders-page-heading" className="orders-title">
                {ORDERS_PAGE_CONTENT.title}
              </h1>
            </div>

            <div className="orders-header__right">
              <div className="orders-header__meta">
                <span className="orders-header__dot" aria-hidden="true" />
                <span>{ORDERS_PAGE_CONTENT.metaLabel}</span>
              </div>

              <a
                href={ROUTES.profile}
                className="orders-profile-link"
                onClick={(event) => handleNavClick(event, 'profile')}
              >
                BACK TO PROFILE
              </a>
            </div>
          </header>

          {/* Clear Demo Data Notice */}
          <div className="orders-demo-banner" role="note">
            <div className="orders-demo-banner__text">
              <p className="orders-demo-banner__title">
                <span className="orders-demo-banner__dot" aria-hidden="true" />
                <span>{ORDERS_PAGE_CONTENT.demoBannerTitle}</span>
              </p>
              <p className="orders-demo-banner__copy">
                {ORDERS_PAGE_CONTENT.demoBannerCopy}
              </p>
            </div>

            {Array.isArray(orders) && orders.length > 0 && (
              <button
                type="button"
                className="orders-demo-toggle"
                onClick={handleToggleEmptyPreview}
              >
                {previewEmpty ? 'SHOW DEMO ORDERS' : 'PREVIEW EMPTY STATE'}
              </button>
            )}
          </div>

          {selectedOrder ? (
            /* Order Details View */
            <div
              className="order-detail"
              aria-labelledby="order-detail-heading"
            >
              <div className="order-detail__topbar">
                <button
                  type="button"
                  className="order-detail__back"
                  onClick={() => setSelectedOrderId(null)}
                >
                  ← BACK TO ALL ORDERS
                </button>

                <span
                  className={`order-status-badge order-status-badge--${
                    STATUS_CLASS_MAP[selectedOrder.orderStatus] || 'processing'
                  }`}
                >
                  <span className="order-status-badge__dot" aria-hidden="true" />
                  <span>{selectedOrder.orderStatus}</span>
                </span>
              </div>

              <div className="order-detail__grid">
                <div className="order-detail__main">
                  <section className="order-detail-card">
                    <div
                      className="order-detail-card__rule"
                      aria-hidden="true"
                    />
                    <div className="order-detail-card__head">
                      <div>
                        <span className="order-detail-card__label">
                          DEMO ORDER DETAILS
                        </span>
                        <h2
                          id="order-detail-heading"
                          className="order-detail-card__id"
                        >
                          {selectedOrder.id}
                        </h2>
                      </div>
                      <p className="order-detail-card__date">
                        Placed {selectedOrder.date}
                      </p>
                    </div>

                    <p className="order-detail-card__note">
                      {selectedOrder.statusNote}
                    </p>

                    <div
                      className="order-detail-card__items"
                      role="list"
                      aria-label="Products in order"
                    >
                      {selectedOrder.items.map((item) => (
                        <div key={`${item.productId}-${item.size}`} role="listitem">
                          {renderOrderItemRow(item)}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <aside className="order-detail__aside">
                  {/* Order Summary Panel */}
                  <section
                    className="order-aside-card"
                    aria-labelledby="order-detail-summary-heading"
                  >
                    <div
                      className="order-aside-card__rule"
                      aria-hidden="true"
                    />
                    <h2
                      id="order-detail-summary-heading"
                      className="order-aside-card__title"
                    >
                      ORDER SUMMARY
                    </h2>

                    <dl className="order-aside-rows">
                      <div className="order-aside-row">
                        <dt className="order-aside-row__label">Order ID</dt>
                        <dd className="order-aside-row__value">
                          {selectedOrder.id}
                        </dd>
                      </div>

                      <div className="order-aside-row">
                        <dt className="order-aside-row__label">Order Date</dt>
                        <dd className="order-aside-row__value">
                          {selectedOrder.date}
                        </dd>
                      </div>

                      <div className="order-aside-row">
                        <dt className="order-aside-row__label">
                          Payment Status
                        </dt>
                        <dd className="order-aside-row__value">
                          {selectedOrder.paymentStatus}
                        </dd>
                      </div>

                      <div className="order-aside-row">
                        <dt className="order-aside-row__label">
                          Order Status
                        </dt>
                        <dd className="order-aside-row__value">
                          {selectedOrder.orderStatus}
                        </dd>
                      </div>

                      <div className="order-aside-row">
                        <dt className="order-aside-row__label">Subtotal</dt>
                        <dd className="order-aside-row__value">
                          ${selectedOrder.subtotal} {selectedOrder.currency}
                        </dd>
                      </div>

                      <div className="order-aside-row">
                        <dt className="order-aside-row__label">Shipping</dt>
                        <dd className="order-aside-row__value order-aside-row__value--muted">
                          Complimentary
                        </dd>
                      </div>

                      <div className="order-aside-row order-aside-row--total">
                        <dt className="order-aside-row__total-label">
                          Order Amount
                        </dt>
                        <dd className="order-aside-row__total-value">
                          ${selectedOrder.total} {selectedOrder.currency}
                        </dd>
                      </div>
                    </dl>
                  </section>

                  {/* Shipping Address Panel */}
                  <section
                    className="order-aside-card"
                    aria-labelledby="order-detail-shipping-heading"
                  >
                    <h2
                      id="order-detail-shipping-heading"
                      className="order-aside-card__title"
                    >
                      SHIPPING ADDRESS
                    </h2>

                    <address className="order-shipping-address">
                      <p className="order-shipping-address__name">
                        {selectedOrder.shippingAddress.fullName}
                      </p>
                      <p>{selectedOrder.shippingAddress.address}</p>
                      <p>
                        {selectedOrder.shippingAddress.city},{' '}
                        {selectedOrder.shippingAddress.state}{' '}
                        {selectedOrder.shippingAddress.postalCode}
                      </p>
                      <p>{selectedOrder.shippingAddress.country}</p>
                      <p className="order-shipping-address__phone">
                        {selectedOrder.shippingAddress.phone}
                      </p>
                    </address>

                    <a
                      href={ROUTES.home}
                      className="order-detail__shop-btn"
                      onClick={(event) => handleNavClick(event, 'home')}
                    >
                      <span>CONTINUE SHOPPING</span>
                      <ArrowRightIcon className="order-detail__shop-icon" />
                    </a>
                  </section>
                </aside>
              </div>
            </div>
          ) : baseOrders.length === 0 ? (
            /* Empty Orders State */
            <div
              className="orders-empty"
              role="region"
              aria-label="No orders found"
            >
              <div className="orders-empty__icon-wrap" aria-hidden="true">
                <BagIcon className="orders-empty__icon" />
                <span className="orders-empty__icon-dot" />
              </div>

              <h2 className="orders-empty__title">NO ORDERS YET</h2>
              <p className="orders-empty__copy">
                You haven&apos;t placed any orders yet, or the empty orders
                preview is active. Explore VELORA&apos;s latest streetwear drops.
              </p>

              <div className="orders-empty__actions">
                <a
                  href={ROUTES.home}
                  className="orders-empty__btn orders-empty__btn--primary"
                  onClick={(event) => handleNavClick(event, 'home')}
                >
                  <span>CONTINUE SHOPPING</span>
                  <ArrowRightIcon className="orders-empty__btn-icon" />
                </a>

                <a
                  href={ROUTES.men}
                  className="orders-empty__btn"
                  onClick={(event) => handleNavClick(event, 'men')}
                >
                  <span>SHOP MEN</span>
                </a>

                <a
                  href={ROUTES.women}
                  className="orders-empty__btn"
                  onClick={(event) => handleNavClick(event, 'women')}
                >
                  <span>SHOP WOMEN</span>
                </a>
              </div>
            </div>
          ) : (
            /* Orders List View */
            <>
              <div
                className="orders-filters"
                role="tablist"
                aria-label="Filter demo orders by status"
              >
                {ORDER_STATUS_FILTERS.map((status) => {
                  const isActive = statusFilter === status
                  return (
                    <button
                      key={status}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`orders-filter-btn${
                        isActive ? ' is-active' : ''
                      }`}
                      onClick={() => setStatusFilter(status)}
                    >
                      {status}
                    </button>
                  )
                })}
              </div>

              {filteredOrders.length === 0 ? (
                <div className="orders-empty" role="status">
                  <h2 className="orders-empty__title">
                    NO {statusFilter.toUpperCase()} ORDERS
                  </h2>
                  <p className="orders-empty__copy">
                    No demo orders match the &ldquo;{statusFilter}&rdquo; filter.
                  </p>
                  <div className="orders-empty__actions">
                    <button
                      type="button"
                      className="orders-empty__btn orders-empty__btn--primary"
                      onClick={() => setStatusFilter('All')}
                    >
                      <span>SHOW ALL ORDERS</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className="orders-list"
                  role="list"
                  aria-label="Customer orders"
                >
                  {filteredOrders.map((order) => {
                    const totalQty = order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0,
                    )
                    const statusVariant =
                      STATUS_CLASS_MAP[order.orderStatus] || 'processing'

                    return (
                      <article
                        key={order.id}
                        className="order-card"
                        role="listitem"
                      >
                        <div
                          className="order-card__top-rule"
                          aria-hidden="true"
                        />

                        <header className="order-card__header">
                          <dl className="order-card__meta">
                            <div className="order-card__meta-item">
                              <dt className="order-card__meta-label">
                                Order ID
                              </dt>
                              <dd className="order-card__meta-value order-card__meta-value--id">
                                {order.id}
                              </dd>
                            </div>

                            <div className="order-card__meta-item">
                              <dt className="order-card__meta-label">
                                Order Date
                              </dt>
                              <dd className="order-card__meta-value">
                                {order.date}
                              </dd>
                            </div>

                            <div className="order-card__meta-item">
                              <dt className="order-card__meta-label">
                                Payment Status
                              </dt>
                              <dd className="order-card__meta-value">
                                {order.paymentStatus}
                              </dd>
                            </div>

                            <div className="order-card__meta-item">
                              <dt className="order-card__meta-label">
                                Order Amount
                              </dt>
                              <dd className="order-card__meta-value order-card__meta-value--amount">
                                ${order.total} {order.currency} ({totalQty}{' '}
                                {totalQty === 1 ? 'item' : 'items'})
                              </dd>
                            </div>
                          </dl>

                          <div className="order-card__status-col">
                            <span
                              className={`order-status-badge order-status-badge--${statusVariant}`}
                            >
                              <span
                                className="order-status-badge__dot"
                                aria-hidden="true"
                              />
                              <span>{order.orderStatus}</span>
                            </span>
                          </div>
                        </header>

                        <div className="order-card__items">
                          {order.items.map(renderOrderItemRow)}
                        </div>

                        <footer className="order-card__footer">
                          <span className="order-card__demo-note">
                            Demo order record — click View Details for full
                            summary &amp; shipping address.
                          </span>

                          <button
                            type="button"
                            className="order-card__details-btn"
                            aria-label={`View details for order ${order.id}`}
                            onClick={() => setSelectedOrderId(order.id)}
                          >
                            <span>VIEW DETAILS</span>
                            <ArrowRightIcon className="order-card__details-icon" />
                          </button>
                        </footer>
                      </article>
                    )
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default OrdersPage
